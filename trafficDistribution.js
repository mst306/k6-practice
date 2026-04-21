import { sleep, check, group } from 'k6';
import http from 'k6/http';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

const TRAFFIC_SPLIT = {
    home: 0.6,  //60%
    news: 0.2,  //20%
    blog: 0.2,  //20%
};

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

    const random = Math.random();  //generate any number between 0 and 1

    if(random < TRAFFIC_SPLIT.home){
    group('Open Home Page', () => {
        const response = http.get(BASE_URL);  
        
        check(response, {
            'is status 200': (r) => r.status ===200,
        });
    });
    sleep(1)
    }

    else if(random < TRAFFIC_SPLIT.home + TRAFFIC_SPLIT.news) {
    group('Open News Page', () => {
        const response = http.get(`${BASE_URL}/news.php`); 
        
        check(response, {
            'news loaded': (r) => r.status ===200,
        });
    });
    sleep(1);
    }

    else {
    group('Open Blogs Page', () => {
        const response = http.get(`${BASE_URL}/blog`); 
        
        check(response, {
            'blog loaded': (r) => r.status ===200,
        });
    });
    sleep(1);
    }
}
    export function handleSummary(data) {
    return {
        "report2.html":htmlReport(data),
    }
}
