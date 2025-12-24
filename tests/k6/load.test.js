import http from 'k6/http';

export const options = {
    stages: [
        { duration: '1s', target: 50 },
        { duration: '2s', target: 100 },
        { duration: '2s', target: 0 },
    ],
};

export default function () {
    http.get(`${__ENV.BASE_URL}`);
}