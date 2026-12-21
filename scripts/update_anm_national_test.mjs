import fs from 'node:fs/promises';
const source=await fs.readFile(new URL('../workers/ctr-brasov-weather/src/index.js',import.meta.url),'utf8');
const {parseDataset}=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {parseDataset};').toString('base64'));
const path=new URL('../anm-national-test.json',import.meta.url);
let old={};
try{old=JSON.parse(await fs.readFile(path,'utf8'))}catch{}
const data=process.argv[2] ? JSON.parse(await fs.readFile(process.argv[2],'utf8')) : await (async()=>{
 const response=await fetch('https://www.meteoromania.ro/wp-json/meteoapi/v2/starea-vremii',{headers:{Accept:'application/json','User-Agent':'ctr-brasov-anm-test/1.0'},signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('ANM HTTP '+response.status);
 return response.json();
})();
const {datasetAt,stations}=parseDataset(data);
if(old.datasetAt && Date.parse(old.datasetAt)>datasetAt)throw Error('Older dataset rejected');
const histories={};
for(const s of stations){
 const h=(old.histories?.[s.station_id]||[]).filter(x=>x.t>=datasetAt-4*3600000);
 if(s.observed_at!==null&&s.wind_kmh!==null&&s.observed_at>=datasetAt-4*3600000&&!h.some(x=>x.t===s.observed_at)){
  h.push({t:s.observed_at,windKmh:s.wind_kmh,dir:s.wind_dir,tempC:s.temperature_c,pressureHpa:s.pressure_hpa});
 }
 histories[s.station_id]=h.sort((a,b)=>a.t-b.t);
}
const snapshot={ok:true,scope:'ro',datasetAt:data.date,stations,histories};
const next=JSON.stringify(snapshot)+'\n';
if(next!==JSON.stringify(old)+'\n')await fs.writeFile(path,next);
console.log('ANM',stations.length,data.date);
