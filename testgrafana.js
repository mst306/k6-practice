import { sleep, check } from 'k6';
import http from 'k6/http';

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com' //read the URL from environment variables from command line, other use this fallabck value -> '...quickpizza...'

export const options = {  //options block - konfiguracija izvrsavanje testa - izvrsice se funkcija dole 10x

    iterations: 10,
    thresholds: {
        http_req_failed: ['rate<0.01'],  //http erros should be less than 1%
        http_req_duration: ['p(95)<200'], //95% of requests should be below 200ms
    }

};

export default () => {

    const res = http.get(BASE_URL);  //get request to the target URL
    sleep(1);
    check(res, {
        'is status 200': (r) => r.status ===200,
    })

}
//simulira 1 korisnika koji ce 10x posetiti url
//svaki request ceka 1s, proverava status code ==200
//metrika performansi: Manje od 1% failed requestova, 95% requestova < 200ms
//generise se rezultat: Avg/min/max/median duration, Iterations/sec, Failed requests