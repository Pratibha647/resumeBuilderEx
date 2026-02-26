const BASE_URL = 'http://localhost:4000/';

// routes used for frontend
const API_PATHS = {
    BASE_URL,
    AUTH: {
        REGISTER: '/api/register',
        LOGIN: '/api/login',
        GET_PROFILE: '/api/profile',
    },
    RESUME: {
        CREATE: '/api/resume',
        GET_ALL: '/api/resume',
        GET_BY_ID: (id) => `/api/resume/${id}`,
        UPDATE: (id) => `/api/resume/${id}`,
        UPDATE_TEMPLATE: (id) => `/api/resume/${id}/template`,
        DELETE: (id) => `/api/resume/${id}`,
        UPLOAD_IMAGES: (id) => `/api/resume/${id}/upload-images`,
        SHARE: (id) => `/api/resume/share/${id}`,
    },
    ANALYTICS: {
        GET: '/api/analytics',
        ACTIVITY: '/api/analytics/activities'
    },
    image: {
        UPLOAD_IMAGE: 'api/upload-image'
    }
};

export default API_PATHS;
