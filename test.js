import http from 'k6/http'; //importuje k6 modul za HTTP requeste (get(), post(), put() isto kao u postmanu)
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
    vus: 10,                     //vus- Virtual Users
    duration: '10s',             //duration - koliko dugo traje test    
};

export default () => {               //izvrsava ovu funkciju iznova i iznova za svakog korisnika
    http.get('https://test.k6.io');  //salje GET request
}

export function handleSummary(data) {
    return {
        "report.html":htmlReport(data),
    }
}

//http.get('https://test.k6.io', {redirects: 0}); //ovo je linija ako zelimo da broj http request == iterations