(function(root){
"use strict";
const industries=[
{id:"fashion",name:"アパレル",kind:"小売",product:"デザイナーバッグ",icon:"♢",color:"#d6a2b7",price:12000,cost:6200,demand:45,staff:2,risk:1.02},
{id:"jewelry",name:"宝飾品",kind:"高級小売",product:"ジュエリー",icon:"◆",color:"#efca82",price:28000,cost:16000,demand:20,staff:2,risk:1.05},
{id:"food",name:"飲食業",kind:"サービス",product:"プレミアムメニュー",icon:"◇",color:"#e3ad75",price:3000,cost:1250,demand:170,staff:2,risk:1.01},
{id:"auto",name:"自動車販売",kind:"小売",product:"プレミアム車両（模型取引）",icon:"◈",color:"#a1becf",price:45000,cost:29000,demand:12,staff:2,risk:1.10},
{id:"hotel",name:"ホテル",kind:"サービス",product:"宿泊プラン",icon:"▥",color:"#b9a4e6",price:14500,cost:7000,demand:35,staff:0,risk:1.03,service:true},
{id:"property",name:"不動産",kind:"サービス",product:"物件仲介サービス",icon:"▦",color:"#d4c192",price:38000,cost:13000,demand:14,staff:3,risk:1.06,service:true},
{id:"chip",name:"半導体製造",kind:"製造",product:"半導体モジュール",icon:"▧",color:"#65ccda",price:11500,cost:5200,demand:45,staff:1,risk:1.03},
{id:"car",name:"自動車製造",kind:"製造",product:"精密車載部品",icon:"▨",color:"#b9d4eb",price:15000,cost:8500,demand:35,staff:1,risk:1.06},
{id:"cosmetic",name:"化粧品製造",kind:"製造",product:"高級美容液",icon:"✧",color:"#ef9eb7",price:5200,cost:2100,demand:100,staff:2,risk:1.01},
{id:"pharma",name:"医薬品製造",kind:"製造",product:"製造研修用製品",icon:"✚",color:"#94d9c6",price:10500,cost:4800,demand:48,staff:1,risk:1.02},
{id:"foodfactory",name:"食品製造",kind:"製造",product:"高級食品",icon:"▣",color:"#edb572",price:2200,cost:1100,demand:220,staff:1,risk:1.01},
{id:"robot",name:"ロボット製造",kind:"製造",product:"制御ユニット",icon:"⚙",color:"#96bcea",price:22000,cost:12500,demand:25,staff:1,risk:1.08}
];
const staff=[
{name:"瀬名 玲奈",role:"財務責任者・CFO",age:32,style:"冷静で知的な財務のプロ",line:"社長、数字の意味を理解すれば、会社はもっと強くなります。"},
{name:"黒瀬 美緒",role:"生産統括・COO",age:30,style:"行動力のある現場責任者",line:"原価の流れを把握して、ライバルより効率的な工場を作りましょう。"},
{name:"白石 彩",role:"営業・販売統括",age:29,style:"華やかな交渉の達人",line:"価格だけでなく利益率も見ながら、売上を伸ばしましょう。"},
{name:"橘 エリカ",role:"資金調達・投資戦略",age:34,style:"洗練された投資アドバイザー",line:"成長には資金が必要です。借入と自己資本のバランスを考えて。"},
{name:"神崎 玲香",role:"国際取引",age:31,style:"国際的な視野を持つ交渉役",line:"海外取引では、為替の変化も利益に影響しますよ。"},
{name:"藤堂 真琴",role:"企業買収・連結会計",age:35,style:"知性と大胆さを兼ね備えた幹部",line:"グループの利益を正しく見るには、内部取引を整理する必要があります。"}
];
const titles={C:["創業の朝","街に第一号店","設備投資の決断","金融街への進出","決算の夜","企業グループの形成","都市の覇者"],I:["工場を立ち上げる","材料と労務の流れ","設備のフル稼働","大口受注の争奪","量産と品質","利益を最大化する","製造王の座"]};
const desc={C:["資本金100万円で創業。帳簿を整え、最初の取引へ。","市場に競合店が出現。現金と債権を管理して信用を築く。","設備投資を検討し、固定資産の取得と償却を学ぶ。","海外取引や金融商品を扱い、リスクを読み解く。","決算報告書を完成させ、投資家の信用を得る。","関連企業と交渉し、連結会計をマスターする。","スポンサーとライバルの前で経営力を証明する。"],I:["小規模工場を開設し、原価の流れを理解する。","材料・労務・経費を管理して生産を始める。","製造間接費を配賦し、部門ごとの効率を改善する。","顧客から大口受注。指図書ごとに採算を判断する。","量産ラインを拡張し、仕掛品や仕損を管理する。","差異分析とCVPで利益最大化を目指す。","工場決算を完成させ、ライバルを追い越す。"]};
const strategies=[{name:"堅実経営",tag:"資金の安全性",pm:1.08,qm:.78,marketing:0,credit:.15},{name:"バランス経営",tag:"売上と利益の両立",pm:1,qm:1,marketing:10000,credit:.27},{name:"市場シェア重視",tag:"大量販売・積極投資",pm:.91,qm:1.35,marketing:25000,credit:.38}];
const rivals=[{name:"ORION",style:"高級ブランド",base:68000,growth:10000},{name:"LUXE",style:"大量生産",base:62000,growth:13000},{name:"NOVA",style:"低価格攻勢",base:53000,growth:15000},{name:"ASTER",style:"財務重視",base:60000,growth:8000},{name:"VANTAGE",style:"多店舗拡大",base:48000,growth:11000}];
const initialBooks=()=>({cash:1000000,ar:0,ap:0,inventory:0,units:0,equipment:0,accDep:0,loan:0,capital:1000000,profit:0,revenue:0,cogs:0,expense:0});
const int=n=>Math.max(0,Math.round(n));
function makeCourse(track,seed){return {track,seed,day:1,index:0,strategy:1,phase:"plan",book:initialBooks(),answers:0,first:0,attempts:0,mistakes:0,hints:0,progress:{},results:[],ledger:[],complete:false,recorded:false,start:Date.now(),duration:0,bond:0,relationSeen:0}}
const pickIndustry=id=>industries.find(x=>x.id===id)||industries[0];
function preview(course,industry,strategyIndex){
 const s=strategies[strategyIndex],b=course.book,d=course.day,prod=course.track==="I",seed=course.seed;
 const r=BKQ.rng(seed+d*131), market=(.87+r(0,26)/100),w=1+(d-1)*.10;
 const price=int(industry.price*s.pm*(1+(d-1)*.018)),unitCost=int(industry.cost*(1+(d-1)*.013)*(prod?.93:1)*(0.96+r(0,8)/100));
 const target=Math.max(1,Math.round(industry.demand*w*s.qm*market));const bought=Math.max(0,target-b.units);
 // Service industries are simplified service packages (unsold ones carry no asset in the C route).
 const service=!!industry.service&&course.track==="C";
 const purchasing=bought*unitCost;
 const stock=b.inventory+purchasing,available=b.units+bought;
 const demand=Math.max(1,Math.round(industry.demand*w*market*(1+(1-s.pm)*2.3)*(1+s.marketing/100000)));
 const sold=Math.min(available,demand);
 const cogs=available?int(stock*sold/available):0;const inventory=service?0:stock-cogs;
 const unused=service?stock-cogs:0, units=service?0:available-sold;
 const sales=sold*price,credit=int(sales*s.credit),cashSales=sales-credit;
 const investment=d===3?80000+(strategyIndex*60000):d===6?50000+(strategyIndex*40000):0;
 const equityInvest=d===6?100000:0;
 const depreciation=int((b.equipment+investment)/60);
 const debtInterest=int(b.loan*.004);
 const fixed=38000+d*4500+s.marketing+ (prod?18000:0)+unused;
 const paySupplier=int(purchasing*.78),newAP=purchasing-paySupplier;
 const loanPay=d===7?Math.min(b.loan,50000):0;
 const cashBefore=b.cash+b.ar-b.ap+cashSales-paySupplier-investment-fixed+unused-debtInterest-loanPay+equityInvest;
 const loanNew=cashBefore<50000?int(50000-cashBefore):0;
 const cash=cashBefore+loanNew;
 const profit=sales-cogs-fixed-depreciation-debtInterest;
 const next={cash,ar:credit,ap:newAP,inventory,units,equipment:b.equipment+investment,accDep:b.accDep+depreciation,loan:b.loan+loanNew-loanPay,capital:b.capital+equityInvest,profit:b.profit+profit,revenue:b.revenue+sales,cogs:b.cogs+cogs,expense:b.expense+fixed+depreciation+debtInterest};
 const ledger=[];const entry=(d,c,v)=>{if(v>0)ledger.push({d,c,v})};
 entry("現金","売掛金",b.ar);entry("買掛金","現金",b.ap);entry(prod?"製造原価（管理用）":service?"サービス準備費":"商品", "現金",paySupplier);entry(prod?"製造原価（管理用）":service?"サービス準備費":"商品","買掛金",newAP);
 entry("現金","売上",cashSales);entry("売掛金","売上",credit);entry("売上原価",prod?"製品":service?"サービス準備費":"商品",cogs);entry("その他費用","現金",fixed-unused);entry("サービス準備費の期間費用","サービス準備費",unused);entry("備品","現金",investment);entry("減価償却費","備品減価償却累計額",depreciation);entry("支払利息","現金",debtInterest);entry("借入金","現金",loanPay);entry("現金","借入金",loanNew);entry("現金","資本金",equityInvest);
 return {sales,price,unitCost,sold,bought,demand,unused,market,investment,depreciation,fixed,profit,credit,loanNew,loanPay,book:next,ledger,day:d};
}
function equity(b){return b.capital+b.profit}
function balance(b){return b.cash+b.ar+b.inventory+b.equipment-b.accDep-(b.ap+b.loan+equity(b))}
function peerProfit(c,ind){
 const days=c.results.length;
 return rivals.map((r,i)=>{
  const nc=makeCourse(c.track,(c.seed+1543*(i+1))>>>0),pref=[0,2,2,0,1][i];
  for(let day=1;day<=days;day++){
   nc.day=day;
   const options=strategies.map((_,k)=>preview(nc,ind,k));
   const merit=options.map((o,k)=>o.profit+(k===pref?ind.price*ind.demand*.014:0)+(i===3?o.book.cash*.006:0)+(i===2?o.sales*.025:0));
   const strategy=merit.indexOf(Math.max(...merit));
   nc.book=options[strategy].book;
  }
  return {name:r.name,style:r.style,profit:nc.book.profit}
 });
}
function rank(c,ind,name){let all=peerProfit(c,ind);all.push({name:name||"自社",style:ind.name,profit:c.book.profit,own:true});return all.sort((a,b)=>b.profit-a.profit)}
function finalizeDay(c,ind){if(c.phase!=="study"||c.index<BKQ.ids(c.track,c.day).length)throw Error("Day incomplete");const v=preview(c,ind,c.strategy);if(Math.abs(balance(v.book))>1)throw Error("Accounting mismatch "+balance(v.book));c.book=v.book;c.results.push({day:c.day,sales:v.sales,profit:v.profit,sold:v.sold,price:v.price,inventory:v.book.inventory,loan:v.loanNew,strategy:c.strategy});c.ledger.push(...v.ledger.map(x=>({...x,day:c.day})));c.bond=Math.min(100,c.bond+10+(v.profit>0?5:0));c.phase="result";if(c.day===7){c.complete=true;c.duration=Math.max(0,Date.now()-c.start)}return v}
function advanceDay(c){if(c.phase!=="result"||c.complete)return false;c.day++;c.index=0;c.mistakes=0;c.phase="plan";return true}
function score(c,ind){const b=c.book;const total=BKQ.ids(c.track).length;const accuracy=c.answers?c.first/c.answers:0;const norm=Math.max(1,ind.demand*ind.price*7); const clamp=(x)=>Math.max(0,Math.min(1,x));const prof=Math.round(35000*clamp(b.profit/(norm*.19)));const study=Math.round(30000*clamp(c.first/total));const assets=Math.round(15000*clamp((equity(b)-b.capital+1000000)/(1000000+norm*.16)));const safety=Math.round(10000*clamp((b.cash+b.ar)/(Math.max(100000,b.ap+b.loan)+100000)));const eff=Math.round(10000*clamp(b.revenue?b.profit/b.revenue/.20:0));return {total:prof+study+assets+safety+eff,prof,study,assets,safety,eff,accuracy:Math.round(accuracy*100)}}
function seedFor(c,id){const h=Array.from(id).reduce((n,a)=>Math.imul(n,31)+a.charCodeAt(0),0);return (c.seed+h+c.day*131)>>>0}
root.BKE={industries,staff,titles,desc,strategies,rivals,initialBooks,makeCourse,pickIndustry,preview,equity,balance,peerProfit,rank,finalizeDay,advanceDay,score,seedFor};
})(typeof globalThis!=="undefined"?globalThis:window);
