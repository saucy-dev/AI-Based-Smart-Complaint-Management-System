/** AI Service — API call for standalone AI analysis */
import api from './api';

const aiService = {
  analyze: (data) => api.post('/ai/analyze', data),
};

export default aiService;
