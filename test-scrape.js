const fetch = require('node-fetch');

async function test() {
  try {
    const url = 'https://api.allorigins.win/get?url=' + encodeURIComponent('https://tradingeconomics.com/commodity/carbon');
    const res = await fetch(url);
    const data = await res.json();
    const html = data.contents;
    // For Trading Economics, we look for id="price" or class="market-ticker-price" or <span id="price" class="...
    const match = html.match(/id="price"\s*class="[^"]*"\s*>([^<]+)</i) || html.match(/class="market-ticker-price"[^>]*>([^<]+)</i);
    console.log("TradingEconomics:", match ? match[1].trim() : "Not found");
  } catch (e) {
    console.log("TE Error", e);
  }

  try {
    const url = 'https://api.allorigins.win/get?url=' + encodeURIComponent('https://markets.businessinsider.com/commodities/co2-emissionsrechte');
    const res = await fetch(url);
    const data = await res.json();
    const html = data.contents;
    const match = html.match(/class="price-section__current-value">([^<]+)</i);
    console.log("BusinessInsider:", match ? match[1].trim() : "Not found");
  } catch (e) {
    console.log("BI Error", e);
  }
}

test();
