import http from 'k6/http';

export const options = {
    stages: [
        { duration: '10s', target: 300 },
        { duration: '20s', target: 0 },
    ],
};

export default function () {
    http.get(`${__ENV.BASE_URL}`);
}