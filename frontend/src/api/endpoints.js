export const ENDPOINTS = {
    VOTERS: {
        REGISTER: '/voters',
        GET: (id) => `/voters/${id}`,
        MARK_VOTED: (id) => `/voters/${id}/vote`, // Used internally by backend mostly but good to have
    },
    VOTES: {
        CAST: '/votes',
    },
    RESULTS: {
        GET: '/results',
    }
};
