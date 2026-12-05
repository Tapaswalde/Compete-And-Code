import api from './api';

export const userService = {
  async getMyStats() {
    const response = await api.get('/users/me/stats');
    return response.data;
  },

  async getMyMatchHistory(limit = 10) {
    const response = await api.get('/users/me/matches', {
      params: { limit },
    });
    return response.data;
  },

  async getLeaderboard({ page = 1, pageSize = 10, sortBy = 'rating', order = 'desc' } = {}) {
    const response = await api.get('/leaderboard', {
      params: {
        page,
        page_size: pageSize,
        sort_by: sortBy,
        order,
      },
    });
    return response.data;
  },
};