'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const script=read('planner.js');
const contracts={
  "en": {
    "note": "Fictional traffic check: 2.4 MB per view and 100,000 monthly views produces 0.4579 g per view and 45.79 kg per month. At 1.2 MB and the same views, the display is 0.2289 g and 22.89 kg. If views double to 200,000, the per-view estimate stays 0.2289 g but the monthly estimate returns to 45.79 kg. Zero views yields zero for this model’s monthly transfer, not zero website emissions. The estimate uses fixed illustrative factors and unrounded intermediate values; lower per-view transfer alone is not proof of lower total emissions or a full CO₂e footprint.",
    "label": "Review a separate illustrative Brazilian electricity-grid example",
    "limit": "That example uses a separate grid reference and a facility-energy scenario. Do not treat its factor as this calculator’s actual hosting emissions, add the estimates, or infer a provider ranking. No inputs are transferred.",
    "href": "https://ziontechgroup.com/green-cloud-picker/#brazil-sin-example",
    "lang": "en"
  },
  "pt": {
    "note": "Teste fictício de tráfego: 2,4 MB por acesso e 100 mil acessos mensais resultam em 0,4579 g por acesso e 45,79 kg por mês. Com 1,2 MB e os mesmos acessos, são exibidos 0,2289 g e 22,89 kg. Se os acessos dobrarem para 200 mil, a estimativa por acesso continua em 0,2289 g, mas a mensal volta a 45,79 kg. Zero acessos gera zero para a transferência mensal deste modelo, não zero emissões do site. A estimativa usa fatores ilustrativos fixos e valores intermediários sem arredondar; reduzir a transferência por acesso não comprova redução da emissão total nem uma pegada completa em CO₂e.",
    "label": "Veja o exemplo ilustrativo separado da rede elétrica brasileira",
    "limit": "Esse exemplo usa uma referência separada da rede e um cenário de consumo da instalação. Não trate seu fator como emissão real da hospedagem desta calculadora, não some as estimativas nem infira ranking de fornecedores. Nenhuma entrada é transferida.",
    "href": "https://ziontechgroup.com/green-cloud-picker/index-pt-br.html#brazil-sin-example",
    "lang": "pt-BR"
  },
  "es": {
    "note": "Prueba ficticia de tráfico: 2,4 MB por visita y 100.000 visitas al mes producen 0,4579 g por visita y 45,79 kg al mes. Con 1,2 MB y las mismas visitas se muestran 0,2289 g y 22,89 kg. Si las visitas se duplican a 200.000, la estimación por visita sigue en 0,2289 g, pero la mensual vuelve a 45,79 kg. Cero visitas da cero en la transferencia mensual de este modelo, no cero emisiones del sitio. La estimación usa factores ilustrativos fijos y valores intermedios sin redondear; reducir la transferencia por visita no demuestra menos emisiones totales ni una huella completa en CO₂e.",
    "label": "Consulta el ejemplo ilustrativo independiente de la red eléctrica brasileña",
    "limit": "Ese ejemplo usa una referencia de red diferente y un escenario de consumo de instalación. No interpretes su factor como emisiones reales del alojamiento de esta calculadora, no sumes las estimaciones ni deduzcas una clasificación de proveedores. No se transfieren datos.",
    "href": "https://ziontechgroup.com/green-cloud-picker/index-es.html#brazil-sin-example",
    "lang": "es"
  },
  "fr": {
    "note": "Essai fictif de trafic : 2,4 Mo par vue et 100 000 vues mensuelles donnent 0,4579 g par vue et 45,79 kg par mois. Avec 1,2 Mo et les mêmes vues, l’affichage donne 0,2289 g et 22,89 kg. Si les vues doublent à 200 000, l’estimation par vue reste 0,2289 g, mais l’estimation mensuelle revient à 45,79 kg. Zéro vue donne zéro pour le transfert mensuel de ce modèle, pas zéro émission du site. L’estimation utilise des facteurs illustratifs fixes et des valeurs intermédiaires non arrondies ; une baisse du transfert par vue ne prouve pas une baisse des émissions totales ni une empreinte complète en CO₂e.",
    "label": "Consulter l’exemple illustratif distinct du réseau électrique brésilien",
    "limit": "Cet exemple utilise une référence de réseau distincte et un scénario de consommation d’installation. Ne prenez pas son facteur pour les émissions réelles de l’hébergement de ce calculateur, n’additionnez pas les estimations et n’en déduisez aucun classement de fournisseurs. Aucune donnée n’est transférée.",
    "href": "https://ziontechgroup.com/green-cloud-picker/index-fr.html#brazil-sin-example",
    "lang": "fr"
  },
  "de": {
    "note": "Fiktive Verkehrsmengenprüfung: 2,4 MB pro Aufruf bei 100.000 Aufrufen monatlich ergeben 0,4579 g pro Aufruf und 45,79 kg pro Monat. Bei 1,2 MB und gleicher Aufrufzahl zeigt die Anzeige 0,2289 g und 22,89 kg. Verdoppeln sich die Aufrufe auf 200.000, bleibt die Schätzung pro Aufruf bei 0,2289 g, doch monatlich ergibt sich wieder 45,79 kg. Null Aufrufe ergeben null für den monatlichen Transfer dieses Modells, nicht null Website-Emissionen. Die Schätzung verwendet feste beispielhafte Faktoren und ungerundete Zwischenwerte; weniger Transfer je Aufruf belegt weder geringere Gesamtemissionen noch einen vollständigen CO₂e-Fußabdruck.",
    "label": "Das separate illustrative Beispiel zum brasilianischen Stromnetz ansehen",
    "limit": "Dieses Beispiel nutzt eine separate Netzreferenz und ein Szenario zum Energieverbrauch einer Anlage. Verwenden Sie den Faktor nicht als tatsächliche Hosting-Emissionen dieses Rechners, addieren Sie die Schätzungen nicht und leiten Sie keine Anbieter-Rangliste ab. Es werden keine Eingaben übertragen.",
    "href": "https://ziontechgroup.com/green-cloud-picker/index-de.html#brazil-sin-example",
    "lang": "de"
  }
};
function staticCheck(html,v){
 const note='<p id="traffic-scenario-note">'+v.note+'</p>';
 const link='<a id="grid-comparison-link" href="'+v.href+'" lang="'+v.lang+'" hreflang="'+v.lang+'" aria-describedby="grid-comparison-note">'+v.label+'</a>';
 assert.ok(html.includes(note));assert.ok(html.includes(link));assert.ok(html.includes('<p id="grid-comparison-note">'+v.limit+'</p>'));
 assert.equal((html.match(/(?:^|\s)id="grid-comparison-link"/g)||[]).length,1);
 assert.equal((html.match(/<a /g)||[]).length,17);assert.ok(html.includes('<html lang="'+v.lang+'">'));
 assert.ok(read('README.md').includes(v.href));assert.equal(new URL(v.href).search,'');
}
function fixture(html,lang){
 const element=()=>({textContent:'',children:[],fn:{},attrs:{},
  replaceChildren(...children){this.children=children;},addEventListener(e,f){this.fn[e]=f;},
  setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];},focus(){this.focused=true;}
 });
 const data=JSON.parse(html.match(/data-text="([^"]+)"/)[1].replaceAll('&quot;','"').replaceAll('&amp;','&'));
 const fields=[2.4,100000].map(n=>Object.assign(element(),{value:String(n),defaultValue:String(n),validity:{valid:true}}));
 const result=element(),warning=element(),demo=element();
 const form=Object.assign(element(),{dataset:{tool:'carbon',text:JSON.stringify(data)},hidden:true,querySelectorAll:()=>fields,
 querySelector:s=>({'#result':result,'.error':warning,'#demo':demo}[s])});
 vm.runInNewContext(script,{Intl,document:{documentElement:{lang},querySelector:()=>form,createElement:element},setTimeout:f=>f()});
 const snapshot=()=>result.children.map(x=>x.textContent);
 return {data,fields,result,warning,form,demo,snapshot,run(values){fields.forEach((f,i)=>{f.value=String(values[i]);f.validity.valid=true;});form.fn.input();return snapshot();}};
}
for(const [code,v] of Object.entries(contracts)){
 test(code+' exact localized grid guide, traffic factor, defaults and privacy',()=>{
  const html=read((code==='en'?'':code+'/')+'index.html');
  staticCheck(html,v);
  assert.throws(()=>staticCheck(html.replace(v.href,'https://ziontechgroup.com/'),v));
  assert.throws(()=>staticCheck(html.replace('id="grid-comparison-link"','data-id="grid-comparison-link"'),v));
  assert.throws(()=>staticCheck(html.replace(v.note,'Certified actual hosting footprint'),v));
  assert.doesNotMatch(script,/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|innerHTML)\b/);
  assert.doesNotMatch(read('README.md'),/with green hosting recommendations/);
  const f=fixture(html,v.lang),n=x=>new Intl.NumberFormat(v.lang,{maximumSignificantDigits:4}).format(x),d=f.data;
  assert.equal(f.form.hidden,false);
  const expected=(g,k)=>[d.label,n(g)+' '+d.messages[0],n(k)+' '+d.messages[1]];
  assert.deepEqual(f.snapshot(),expected(.4579,45.79));
  for(const [values,out] of [[[1.2,100000],[.2289,22.89]],[[1.2,200000],[.2289,45.79]],[[1.2,0],[.2289,0]],[[0,200000],[0,0]],[[1024,1000],[195.4,195.4]]])assert.deepEqual(f.run(values),expected(...out));
  f.fields[1].validity.valid=false;f.form.fn.input();assert.equal(f.result.children.length,0);assert.equal(f.fields[1].attrs['aria-invalid'],'true');
  assert.equal(f.warning.textContent,d.error);f.fields[1].validity.valid=true;f.demo.fn.click();
  assert.deepEqual(f.snapshot(),expected(.4579,45.79));assert.equal(f.result.focused,true);
 });
}
