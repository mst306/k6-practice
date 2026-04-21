import http from 'k6/http';
import { check } from 'k6';

export default function() {
    let url = 'https://quickpizza.grafana.com/api/json';
    let data = { name: 'Bert' };
    let response = http.post(url, JSON.stringify(data));
    console.log(response.json().json.name);  //Bert

    check(response, {
      'is status 200': (r) => r.status === 200,
    })
}
