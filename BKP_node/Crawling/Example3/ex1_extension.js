const axios = require('axios');
const cheerio = require('cheerio');


const url = "https://www.iban.com/exchange-rates";

fetchData(url).then((res) => {
    if (!res || !res.data) return;
    const html = res.data;
    const $ = cheerio.load(html);
    const statsTable = $('.table.table-bordered.table-hover.downloads > tbody > tr');
    statsTable.each(function() {
        let title = $(this).find('td').text();
        console.log(title);
    });
})

async function fetchData(url) {
    console.log("Crawling data...")
    // make http call to url
    let response = await axios(url).catch((err) => console.log(err));

    if (!response || response.status !== 200) {
        console.log("Error occurred while fetching data");
        return;
    }
    return response;
}