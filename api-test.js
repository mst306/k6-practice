import http from 'k6/http';
import {check} from 'k6';

export const options = {
    thresholds: {
        http_req_failed: ['rate<0.01'], //http errors should be less than 1%
        http_req_duration: ['p(99)<1000'], //99% of requests should be below 1s
    },
};

export default () => {
    const url = 'https://quickpizza.grafana.com/api/users/token/login';
    const payload = JSON.stringify({
        username: "default",
        password: "1234578",
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params); //u res se smesta status,headres, body(response)
    console.log(res.body); 

    check(res, {
        'response code is 200': (res) => res.status == 200,
    });
}