/* Public ABAX market data adapter. No account data, credentials or visitor inputs. */
export const ABAX_ASSETS=[{"symbol":"^GSPC","name":"S&P 500","group":"indices","dec":0},{"symbol":"^IXIC","name":"Nasdaq","group":"indices","dec":0},{"symbol":"^DJI","name":"Dow Jones","group":"indices","dec":0},{"symbol":"^RUT","name":"Russell 2000","group":"indices","dec":0},{"symbol":"^VIX","name":"VIX (volatilidad)","group":"indices","dec":2},{"symbol":"^MERV","name":"Merval (en pesos)","group":"indices","dec":0},{"symbol":"^BVSP","name":"Bovespa","group":"indices","dec":0},{"symbol":"^MXX","name":"México IPC","group":"indices","dec":0},{"symbol":"^STOXX50E","name":"Euro Stoxx 50","group":"indices","dec":0},{"symbol":"^GDAXI","name":"DAX","group":"indices","dec":0},{"symbol":"^FTSE","name":"FTSE 100","group":"indices","dec":0},{"symbol":"^N225","name":"Nikkei 225","group":"indices","dec":0},{"symbol":"^HSI","name":"Hang Seng","group":"indices","dec":0},{"symbol":"000001.SS","name":"Shanghai","group":"indices","dec":0},{"symbol":"^GSPTSE","name":"S&P/TSX (Canadá)","group":"indices","dec":0},{"symbol":"^FCHI","name":"CAC 40 (Francia)","group":"indices","dec":0},{"symbol":"^IBEX","name":"IBEX 35 (España)","group":"indices","dec":0},{"symbol":"FTSEMIB.MI","name":"FTSE MIB (Italia)","group":"indices","dec":0},{"symbol":"^KS11","name":"Kospi (Corea)","group":"indices","dec":0},{"symbol":"^TWII","name":"Taiex (Taiwán)","group":"indices","dec":0},{"symbol":"^AXJO","name":"ASX 200 (Australia)","group":"indices","dec":0},{"symbol":"^NSEI","name":"Nifty 50 (India)","group":"indices","dec":0},{"symbol":"YPF","name":"YPF","group":"adrs","dec":2},{"symbol":"GGAL","name":"Galicia","group":"adrs","dec":2},{"symbol":"BMA","name":"Macro","group":"adrs","dec":2},{"symbol":"PAM","name":"Pampa","group":"adrs","dec":2},{"symbol":"VIST","name":"Vista","group":"adrs","dec":2},{"symbol":"TGS","name":"TGS","group":"adrs","dec":2},{"symbol":"CEPU","name":"Central Puerto","group":"adrs","dec":2},{"symbol":"TEO","name":"Telecom","group":"adrs","dec":2},{"symbol":"BBAR","name":"BBVA Argentina","group":"adrs","dec":2},{"symbol":"SUPV","name":"Supervielle","group":"adrs","dec":2},{"symbol":"EDN","name":"Edenor","group":"adrs","dec":2},{"symbol":"LOMA","name":"Loma Negra","group":"adrs","dec":2},{"symbol":"CRESY","name":"Cresud","group":"adrs","dec":2},{"symbol":"IRS","name":"IRSA","group":"adrs","dec":2},{"symbol":"MELI","name":"Mercado Libre","group":"adrs","dec":2},{"symbol":"GLOB","name":"Globant","group":"adrs","dec":2},{"symbol":"AAPL","name":"Apple","group":"eeuu","dec":2},{"symbol":"MSFT","name":"Microsoft","group":"eeuu","dec":2},{"symbol":"NVDA","name":"Nvidia","group":"eeuu","dec":2},{"symbol":"AMZN","name":"Amazon","group":"eeuu","dec":2},{"symbol":"GOOGL","name":"Alphabet (Google)","group":"eeuu","dec":2},{"symbol":"META","name":"Meta","group":"eeuu","dec":2},{"symbol":"TSLA","name":"Tesla","group":"eeuu","dec":2},{"symbol":"AVGO","name":"Broadcom","group":"eeuu","dec":2},{"symbol":"BRK-B","name":"Berkshire Hathaway","group":"eeuu","dec":2},{"symbol":"JPM","name":"JPMorgan","group":"eeuu","dec":2},{"symbol":"V","name":"Visa","group":"eeuu","dec":2},{"symbol":"MA","name":"Mastercard","group":"eeuu","dec":2},{"symbol":"LLY","name":"Eli Lilly","group":"eeuu","dec":2},{"symbol":"UNH","name":"UnitedHealth","group":"eeuu","dec":2},{"symbol":"JNJ","name":"Johnson & Johnson","group":"eeuu","dec":2},{"symbol":"XOM","name":"Exxon Mobil","group":"eeuu","dec":2},{"symbol":"CVX","name":"Chevron","group":"eeuu","dec":2},{"symbol":"WMT","name":"Walmart","group":"eeuu","dec":2},{"symbol":"COST","name":"Costco","group":"eeuu","dec":2},{"symbol":"PG","name":"Procter & Gamble","group":"eeuu","dec":2},{"symbol":"KO","name":"Coca-Cola","group":"eeuu","dec":2},{"symbol":"HD","name":"Home Depot","group":"eeuu","dec":2},{"symbol":"BAC","name":"Bank of America","group":"eeuu","dec":2},{"symbol":"NFLX","name":"Netflix","group":"eeuu","dec":2},{"symbol":"AMD","name":"AMD","group":"eeuu","dec":2},{"symbol":"ORCL","name":"Oracle","group":"eeuu","dec":2},{"symbol":"CRM","name":"Salesforce","group":"eeuu","dec":2},{"symbol":"DIS","name":"Disney","group":"eeuu","dec":2},{"symbol":"BA","name":"Boeing","group":"eeuu","dec":2},{"symbol":"PLTR","name":"Palantir","group":"eeuu","dec":2},{"symbol":"^IRX","name":"Tesoro EE.UU. 3 meses","group":"tasas","dec":2},{"symbol":"^FVX","name":"Tesoro EE.UU. 5 años","group":"tasas","dec":2},{"symbol":"^TNX","name":"Tesoro EE.UU. 10 años","group":"tasas","dec":2},{"symbol":"^TYX","name":"Tesoro EE.UU. 30 años","group":"tasas","dec":2},{"symbol":"DX-Y.NYB","name":"Índice dólar (DXY)","group":"monedas","dec":2},{"symbol":"EURUSD=X","name":"Euro (US$ por €)","group":"monedas","dec":4},{"symbol":"GBPUSD=X","name":"Libra (US$ por £)","group":"monedas","dec":4},{"symbol":"BRL=X","name":"Real brasileño","group":"monedas","dec":4},{"symbol":"MXN=X","name":"Peso mexicano","group":"monedas","dec":4},{"symbol":"CLP=X","name":"Peso chileno","group":"monedas","dec":2},{"symbol":"JPY=X","name":"Yen japonés","group":"monedas","dec":2},{"symbol":"CNY=X","name":"Yuan chino","group":"monedas","dec":4},{"symbol":"BZ=F","name":"Petróleo Brent","group":"materias","dec":2},{"symbol":"CL=F","name":"Petróleo WTI","group":"materias","dec":2},{"symbol":"NG=F","name":"Gas natural","group":"materias","dec":3},{"symbol":"GC=F","name":"Oro","group":"materias","dec":0},{"symbol":"SI=F","name":"Plata","group":"materias","dec":2},{"symbol":"HG=F","name":"Cobre","group":"materias","dec":3},{"symbol":"ZS=F","name":"Soja (US¢/bushel)","group":"materias","dec":2},{"symbol":"ZC=F","name":"Maíz","group":"materias","dec":2},{"symbol":"ZW=F","name":"Trigo","group":"materias","dec":2},{"symbol":"BTC-USD","name":"Bitcoin","group":"cripto","dec":0},{"symbol":"ETH-USD","name":"Ethereum","group":"cripto","dec":0},{"symbol":"SOL-USD","name":"Solana","group":"cripto","dec":2},{"symbol":"XRP-USD","name":"XRP","group":"cripto","dec":4}];
const ABAX_URL="https://script.google.com/macros/s/AKfycbwdgSrbqH-YubWbkqy9rL3_a3kiaMdvATMd4zCyL2Ml4JRgxged8w6cyEO4K4yvpd_E/exec";
const EXTRA=[['^NDX','Nasdaq 100','indices'],['ARGT','ETF Argentina ARGT','bonos'],['BIL','ETF T-Bills BIL','bonos'],['SHY','ETF Tesoro 1–3 años SHY','bonos'],['IEF','ETF Tesoro 7–10 años IEF','bonos'],['TLT','ETF Tesoro +20 años TLT','bonos'],['EMB','ETF emergentes EMB','bonos'],['LQD','ETF corporativos LQD','bonos'],['HYG','ETF high yield HYG','bonos']];
const finite=n=>n!==null&&n!==undefined&&n!==''&&Number.isFinite(Number(n));
function validDate(date){if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}(?:$|T.*(?:Z|[+-]\d{2}:\d{2})$)/.test(date))return null;const ms=Date.parse(date);return Number.isFinite(ms)&&ms<=Date.now()+300000&&ms>=Date.now()-7*86400000?date:null}
async function request(url,timeout=6500){const r=await fetch(url,{headers:{Accept:'application/json','User-Agent':'Mozilla/5.0 (compatible; GAXSuite/1.0; +https://gaxsuite.com)'},signal:AbortSignal.timeout(timeout),cf:{cacheTtl:300,cacheEverything:true}});if(!r.ok)throw Error('Market source unavailable');return r.json()}
function normalize(a,meta){
 const price=Number(a?.precio),date=validDate(a?.hora)||validDate(a?.diaPx);
 if(!finite(a?.precio)||price<=0||!date)return null;
 const prev=finite(a.prev)&&Number(a.prev)>0?Number(a.prev):null;
 return {symbol:meta.symbol,name:meta.name,group:meta.group,value:price,dec:meta.dec??2,
 change:prev?(price/prev-1)*100:null,changeKind:meta.group==='tasas'?'pb':'percent',
 changePb:prev&&meta.group==='tasas'?(price-prev)*100:null,
 date,source:'ABAX Finance · Yahoo Finance · referencia con demora'};
}

async function loadTreasuryRates(){
 const now=new Date(),months=[new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-1,1)),now];
 const datasets=await Promise.all(months.map(async d=>{
  const month=String(d.getUTCFullYear())+String(d.getUTCMonth()+1).padStart(2,'0');
  const r=await fetch('https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month='+month,{signal:AbortSignal.timeout(6500),cf:{cacheTtl:3600,cacheEverything:true}});
  if(!r.ok)throw Error('Treasury unavailable');return r.text();
 }));
 const entries=datasets.flatMap(xml=>[...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m=>m[1])).map(entry=>{
  const day=entry.match(/<d:NEW_DATE[^>]*>(\d{4}-\d{2}-\d{2})/);
  return day?{day:day[1],entry}:null;
 }).filter(x=>x&&validDate(x.day)).sort((a,b)=>a.day.localeCompare(b.day));
 const uniqueEntries=[...new Map(entries.map(e=>[e.day,e])).values()];
 const output=[];
 for(const [symbol,name,field] of [['UST1M','Tesoro EE.UU. 1 mes','BC_1MONTH'],['UST3M','Tesoro EE.UU. 3 meses','BC_3MONTH'],['UST6M','Tesoro EE.UU. 6 meses','BC_6MONTH'],['UST1Y','Tesoro EE.UU. 1 año','BC_1YEAR'],['UST2Y','Tesoro EE.UU. 2 años','BC_2YEAR'],['UST5Y','Tesoro EE.UU. 5 años','BC_5YEAR'],['UST10Y','Tesoro EE.UU. 10 años','BC_10YEAR'],['UST30Y','Tesoro EE.UU. 30 años','BC_30YEAR']]){
  const values=uniqueEntries.map(e=>{const m=e.entry.match(new RegExp('<d:'+field+'[^>]*>([0-9.]+)</d:'+field+'>'));return m?{value:Number(m[1]),date:e.day}:null}).filter(e=>e&&Number.isFinite(e.value)&&e.value>0);
  const q=values.at(-1),prev=values.at(-2);if(q)output.push({symbol,name,group:'tasas',...q,change:null,changeKind:'pb',changePb:prev?(q.value-prev.value)*100:null,source:'U.S. Treasury · curva par diaria · fecha efectiva'});
 }return output;
}
async function loadFedRate(type){
 const path=type==='SOFR'?'secured/sofr':'unsecured/effr';
 const data=await request('https://markets.newyorkfed.org/api/rates/'+path+'/last/2.json');
 const rows=(data?.refRates||[]).filter(r=>r.type===type&&validDate(r.effectiveDate)&&finite(r.percentRate)).sort((a,b)=>a.effectiveDate.localeCompare(b.effectiveDate));
 const q=rows.at(-1),prev=rows.at(-2);if(!q)return [];
 return [{symbol:type,name:type==='SOFR'?'SOFR':'Fed · tasa efectiva EFFR',group:'tasas',value:Number(q.percentRate),date:q.effectiveDate,change:null,changeKind:'pb',changePb:prev?(Number(q.percentRate)-Number(prev.percentRate))*100:null,source:'Federal Reserve Bank of New York · tasa diaria · fecha efectiva'}];
}

export async function loadAbaxMarkets(){
 const outcomes=await Promise.allSettled([
  request(ABAX_URL),
  request('https://terminal.abaxfinance.com.ar/merval.php'),
  ...EXTRA.map(async([symbol,name,group])=>{
   let d;
   const path='/v8/finance/chart/'+encodeURIComponent(symbol)+'?interval=1d&range=1d';
   try{d=await request('https://query1.finance.yahoo.com'+path,3000)}catch{d=await request('https://query2.finance.yahoo.com'+path,3000)}
   const m=d?.chart?.result?.[0]?.meta;
   if(m?.symbol!==symbol)return null;
   const q=normalize({precio:m.regularMarketPrice,prev:m.chartPreviousClose,hora:Number.isFinite(m.regularMarketTime)?new Date(m.regularMarketTime*1000).toISOString():null},{symbol,name,group,dec:2});
   if(q)q.source='Yahoo Finance · referencia con demora';return q;
  }),
  loadTreasuryRates(),loadFedRate('SOFR'),loadFedRate('EFFR')
 ]);
 const data=outcomes[0].status==='fulfilled'?outcomes[0].value:null;
 const rows=Array.isArray(data?.global?.activos)?data.global.activos:[];
 const markets=[];
 for(const meta of ABAX_ASSETS){
  if(meta.symbol==='^MERV')continue; // Yahoo's old Merval is frozen; never use it as a fallback.
  const q=normalize(rows.find(a=>a.simbolo===meta.symbol),meta);
  if(q)markets.push(q);
 }
 const m=outcomes[1].status==='fulfilled'?outcomes[1].value:null;
 // 'hora' is the PHP retrieval time. Preserve 'dia' as the actual quote date.
 const day=validDate(m?.dia);
 if(day&&finite(m.precio)&&Number(m.precio)>0){
  const prev=finite(m.prev)&&Number(m.prev)>0?Number(m.prev):null;
  markets.push({symbol:'^MERV',name:'Merval · BYMA',group:'indices',value:Number(m.precio),dec:2,change:prev?(Number(m.precio)/prev-1)*100:null,date:day,source:'ABAX Finance · BYMA · fecha del dato; no hora de consulta'});
 }
 for(const item of outcomes.slice(2))if(item.status==='fulfilled'&&item.value){if(Array.isArray(item.value))markets.push(...item.value);else markets.push(item.value)}
 return markets;
}
