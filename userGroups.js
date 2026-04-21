import { sleep, check, group } from 'k6';
import http from 'k6/http';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com' 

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

export default () => {

    group('Open Home Page', () => {
        const response = http.get(BASE_URL);  

        check(response, {
            'is status 200': (r) => r.status ===200,
        });
    });

    sleep(1)

    group('Open News Page', () => {
        const response = http.get(`${BASE_URL}/news.php`); 
        
        check(response, {
            'news loaded': (r) => r.status ===200,
        });
    });

    sleep(1);

    group('Open Blogs Page', () => {
        const response = http.get(`${BASE_URL}/blog`); 
        
        check(response, {
            'blog loaded': (r) => r.status ===200,
        });
    });

    sleep(1);
}
    export function handleSummary(data) {
    return {
        "report1.html":htmlReport(data),
    }
}
