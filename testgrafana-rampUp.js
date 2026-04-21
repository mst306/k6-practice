//you can ramp up the number of VUs up and down during the test
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 20 },
    { duration: '20s', target: 20 },
    { duration: '5s', target: 0 },
  ],
  threshold: {
    http_req_duration: ['p(95)<150']
  }
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com/');
  check(res, { 
    'status was 200': (r) => r.status == 200 
  });

  sleep(1);
}