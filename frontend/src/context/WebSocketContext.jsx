import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';

const WebSocketContext = createContext(null);

export function WebSocketProvider({ children }) {
  const { user } = useAuth();
  const [connected, setConnected] = useState(false);
  const [onlineCount, setOnlineCount] = useState(0);
  const [onlineUserIds, setOnlineUserIds] = useState([]);

  const wsRef = useRef(null);
  const listenersRef = useRef(new Set());
  const reconnectTimerRef = useRef(null);

  const subscribe = useCallback((listener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const sendMessage = useCallback((payload) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  }, []);

  useEffect(() => {
    const token = sessionStorage.getItem('access_token');
    if (!user || !token) {
      setConnected(false);
      setOnlineCount(0);
      setOnlineUserIds([]);
      return;
    }

    let isUnmounted = false;
    let pingInterval = null;

    const wsBaseUrl = (import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws');

    const connect = () => {
      if (isUnmounted) return;

      const socket = new WebSocket(`${wsBaseUrl}?token=${encodeURIComponent(token)}`);
      wsRef.current = socket;

      socket.onopen = () => {
        if (isUnmounted) {
          socket.close();
          return;
        }
        setConnected(true);
        pingInterval = setInterval(() => {
          if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ type: 'ping' }));
          }
        }, 25000);
      };

      socket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);

          if (message.type === 'presence_update') {
            setOnlineCount(message.online_count ?? 0);
            setOnlineUserIds(message.online_user_ids ?? []);
          }

          // Notify all subscribed components (Matchmaking, Arena, etc.)
          listenersRef.current.forEach((listener) => listener(message));
        } catch {
          // Ignore malformed frames
        }
      };

      socket.onclose = (event) => {
        setConnected(false);
        if (pingInterval) clearInterval(pingInterval);

        // Do not reconnect if rejected due to invalid/expired auth token (1008)
        if (!isUnmounted && event.code !== 1008) {
          reconnectTimerRef.current = setTimeout(connect, 3000);
        }
      };
    };

    connect();

    return () => {
      isUnmounted = true;
      if (pingInterval) clearInterval(pingInterval);
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [user]);

  return (
    <WebSocketContext.Provider
      value={{ connected, onlineCount, onlineUserIds, subscribe, sendMessage }}
    >
      {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocket() {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used inside a WebSocketProvider');
  }
  return context;
}