#!/usr/bin/env node
/* Orante feed builder. Reads the calendar engine out of ordo.html (single source of truth)
   and writes subscribable .ics layers.  Usage: node build-feeds.js [year ...] [--out dir] [--us] [--strict] */
const fs=require("fs"),path=require("path");
const args=process.argv.slice(2);
const years=args.filter(a=>/^\d{4}$/.test(a)).map(Number);if(!years.length)years.push(2026);
const out=args.includes("--out")?args[args.indexOf("--out")+1]:"feeds";
const opts={us:!args.includes("--no-us"),strict:args.includes("--strict")};
const src=fs.readFileSync(path.join(__dirname,"app","index.html"),"utf8");
const engine=src.slice(src.indexOf("const MON="),src.indexOf("/* ===================== UI"));
const E={};(new Function("E",engine+";Object.assign(E,{buildYear,computeTransfers,computeDay,D,DOW,MON,FASTLAW,PLEN_COND,DAILY_PLEN})"))(E);

const esc=s=>String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n");
const fold=l=>{const b=Buffer.from(l,"utf8");if(b.length<=75)return l;let o=[],i=0;while(i<b.length){let n=i?74:75;while(n>1&&i+n<b.length&&(b[i+n]&0xC0)===0x80)n--;o.push((i?" ":"")+b.slice(i,i+n).toString("utf8"));i+=n}return o.join("\r\n")};
const ymd=dt=>dt.getFullYear()+String(dt.getMonth()+1).padStart(2,"0")+String(dt.getDate()).padStart(2,"0");
const next=dt=>{const x=new Date(dt);x.setDate(x.getDate()+1);return x};
const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+/,"");
const cls=c=>c===1?"I class":c===2?"II class":c===3?"III class":c===4?"IV class":"";

function cal(name,desc,color,events){
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Orante//Ordo 1962//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH",
    "X-WR-CALNAME:"+esc(name),"X-WR-CALDESC:"+esc(desc),"X-APPLE-CALENDAR-COLOR:"+color,"REFRESH-INTERVAL;VALUE=DURATION:P1W","X-PUBLISHED-TTL:P1W"];
  events.forEach(e=>{
    L.push("BEGIN:VEVENT","UID:"+e.uid,"DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+ymd(e.dt),"DTEND;VALUE=DATE:"+ymd(next(e.dt)),
      "SUMMARY:"+esc(e.summary),"DESCRIPTION:"+esc(e.desc),"TRANSP:TRANSPARENT","CLASS:PUBLIC");
    if(e.url)L.push("URL:"+e.url);
    if(e.html)L.push("X-ALT-DESC;FMTTYPE=text/html:"+esc(e.html));
    if(e.cat)L.push("CATEGORIES:"+esc(e.cat));
    /* alarms: [text, trigger] pairs, relative to local midnight of the day. PT6H = 6 am that day, -PT6H = 6 pm the evening before */
    (e.alarms||[]).forEach(a=>L.push("BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+esc(a[0]),"TRIGGER:"+a[1],"END:VALARM"));
    L.push("END:VEVENT");
  });
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n")+"\r\n";
}

/* saints.json: a sentence, patronage and a prayer link per celebration, keyed by name, so it serves every year */
let SAINTS={};try{JSON.parse(fs.readFileSync(path.join(__dirname,"saints.json"),"utf8")).forEach(x=>{SAINTS[x.key]=x})}catch(e){}
/* Divinum Officium: Mass propers and the Hours for the day, 1960 rubrics, Latin with English */
const DO="https://www.divinumofficium.com/cgi-bin/",DOV="&version=Rubrics%201960%20-%202020%20USA&lang2=English";
const doDate=dt=>String(dt.getMonth()+1).padStart(2,"0")+"-"+String(dt.getDate()).padStart(2,"0")+"-"+dt.getFullYear();
const doMass=dt=>DO+"missa/missa.pl?date="+doDate(dt)+"&date1="+doDate(dt)+"&command=prayMissa&version=Rubrics%201960%20-%201960&lang2=English";
const doHour=(dt,h)=>DO+"horas/Pofficium.pl?date1="+doDate(dt)+"&command=pray"+h+DOV;
const prayLines=dt=>["Mass propers (Divinum Officium): "+doMass(dt),"Lauds: "+doHour(dt,"Laudes"),"Vespers: "+doHour(dt,"Vesperae"),"Compline: "+doHour(dt,"Completorium")];
/* Novus Ordo (USCCB) for the same day, so Mass-goers can see both calendars */
let NOVUS={};years.forEach(y=>{try{Object.assign(NOVUS,JSON.parse(fs.readFileSync(path.join(__dirname,"novus-"+y+".json"),"utf8")))}catch(e){}});
const novusLines=iso=>{const n=NOVUS[iso];if(!n)return[];const cap=w=>w?w.charAt(0).toUpperCase()+w.slice(1):"";const L=["Novus Ordo (USCCB): "+n.name+" · "+n.rank+" · "+n.color+(n.opt.length?" · optional: "+n.opt.join("; "):"")];
  if(n.hdo)L.push("Novus Ordo: holy day of obligation (USA).");if(n.note)L.push("Novus Ordo: "+n.note);if(n.fast)L.push("Novus Ordo: "+n.fast);return L};
const saintLines=(names,y)=>{if(y!==2026)return[];const out=[];names.forEach(n=>{const x=SAINTS[n];if(!x)return;const who=n.replace(/,.*$/,"");
  if(x.blurb)out.push(x.blurb);
  if(x.patron_of)out.push(who+" · patron of "+x.patron_of);
  if(x.prayer_url)out.push((x.prayer_title||"Prayer")+": "+x.prayer_url)});return out};
/* What each dated grant asks beyond the usual conditions (Enchiridion Indulgentiarum, 4th ed. 1999, and the decrees cited in the Ordo). */
const SPEC={
 "Urbi et Orbi blessing":(r,dt,Y)=>{const easter=Y.E&&dt.getTime()===Y.E.getTime();return "It must be received as it is given: in St Peter's Square, or by following the live broadcast. A recording watched afterwards does not count. The Pope usually gives it at 12:00 noon in Rome ("+(easter?"CEST":"CET")+"), which is 6:00 am US Eastern ("+(easter?"EDT":"EST")+"); check the Vatican's schedule for the day."},
 "Veni Creator (1 Jan)":()=>"The hymn must be said or sung publicly, in a church or with others; said alone it gains a partial indulgence.",
 "Veni Creator (Pentecost)":()=>"The hymn must be said or sung publicly, in a church or with others; said alone it gains a partial indulgence.",
 "Te Deum (31 Dec)":()=>"The hymn must be said or sung publicly, in a church or with others; said alone it gains a partial indulgence.",
 "Christian Unity week closing":()=>"Both parts are needed: some of the week's services, and being present at its close.",
 "En ego after Communion":()=>"Only on the Fridays of Lent, on a day you have received Communion, and before an image of Christ crucified; on other days the prayer gains a partial indulgence.",
 "Tantum ergo at reposition":()=>"It is said or sung during the solemn reposition that follows the Mass of the Lord's Supper, so you must be at that rite.",
 "Adoration of the Cross":()=>"It is gained by taking part in the adoration of the Cross within the Good Friday liturgy itself, in person.",
 "Renew baptismal promises":()=>"The renewal must be made at the celebration of the Easter Vigil. The same grant applies on the anniversary of your own baptism.",
 "Divine Mercy devotions":()=>"In a church or chapel, either take part in the devotions held in honour of Divine Mercy, or before the Blessed Sacrament say an Our Father, the Creed and a prayer to the merciful Jesus, such as \"Merciful Jesus, I trust in you\". The sick and others who cannot go may gain it before an image of the merciful Jesus, intending to meet the conditions as soon as they can.",
 "Corpus Christi procession":()=>"You must take part in the procession itself, inside or outside a church. Where the feast is kept on the following Sunday, the procession and its indulgence are that day.",
 "Act of Reparation":()=>"The act must be recited publicly on the feast of the Sacred Heart; said alone it gains a partial indulgence.",
 "Act of Dedication to Christ the King":()=>"The act must be recited publicly on the feast of Christ the King; said alone it gains a partial indulgence. The grant names the feast, which the newer calendar keeps in November: ask your pastor which day applies where you worship.",
 "Blessed object + profession of faith":()=>"The object (a crucifix, rosary, scapular or medal) must have been blessed by the Pope or a bishop, and you add a profession of faith in any approved form, such as the Apostles' Creed.",
 "Portiuncula visit":()=>"Visit your parish church, the cathedral, a minor basilica or a Franciscan church and say there an Our Father and the Creed. The visit may be made from noon on 1 August to midnight on 2 August; the bishop may move the day to a nearby Sunday.",
 "Cemetery visit for the dead":()=>"It can be gained once on each day from 1 to 8 November, and only for the souls in Purgatory, not for yourself.",
 "Church visit for the dead":()=>"Say there an Our Father and the Creed. The visit may be made from noon on 1 November to midnight on 2 November; with the bishop's consent it may be kept on the Sunday before or after, or on All Saints. It is only for the souls in Purgatory."};
const COND="Conditions for every plenary indulgence: be in the state of grace at least when the work is finished, and intend to gain it; be detached from all sin, even venial; go to sacramental Confession within about 20 days before or after; receive Holy Communion; and pray for the Pope's intentions (an Our Father and a Hail Mary suffice). Communion and the prayer are best on the same day as the work. Only one plenary indulgence can be gained in a day. One Confession serves for several; each needs its own Communion and prayer. If any condition is missing, the indulgence is partial. It may be kept for yourself or applied to the dead, not to another living person.";
const feasts=[],fasts=[],holy=[],ind=[],all=[];
years.forEach(y=>{
  const Y=E.buildYear(y);E.computeTransfers(Y,y,opts);
  for(let m=1;m<=12;m++)for(let d=1;d<=31;d++){
    const dt=E.D(y,m,d);if(dt.getMonth()!==m-1)continue;
    const r=E.computeDay(dt,Y,opts);
    const sw={white:"⚪",red:"🔴",green:"🟢",violet:"🟣",rose:"🩷",black:"⚫"}[r.color]||"";
    const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
    const sx=SAINTS[r.cel.name];
    const fastS=r.fast==="fastabs"?"Fast and abstinence":r.fast==="fast"?"Fast":r.fast==="abs"?"Abstinence":null;
    const why=r.ember?"Ember day":r.vigil||/Vigil/.test(r.cel.name)?"vigil":(m===10&&d===31)?"Vigil of All Saints":r.fast==="abs"?"Friday":"Lent";
    const hdo=r.univHDO&&!r.isSunday?(r.usHDO?"Holy day of obligation.":"Holy day on the universal list; not binding in the United States."):null;
    const dot=t=>/[.!?]$/.test(t.trim())?t.trim():t.trim()+".";
    /* the Pope's blessing Urbi et Orbi, given at Christmas and Easter, carries a plenary indulgence (Enchiridion Indulgentiarum 1999, grant 4) */
    if(((m===12&&d===25)||(Y.E&&dt.getTime()===Y.E.getTime()))&&!r.ind.some(x=>/Urbi et Orbi/.test(x[1])))r.ind.unshift(["plen","Receive devoutly the Pope's blessing Urbi et Orbi, in person or by live radio, television or internet.","Ench. Ind. 1999, conc. 4","Urbi et Orbi blessing"]);
    /* first in the list: the day's indulgence by name, with a link to the Enchiridion Indulgentiarum (4th ed., Latin, vatican.va) */
    const AUTH="https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html";
    const indS=r.ind.length?["Plenary indulgence today: "+r.ind.map(x=>x[3]||x[1]).join("; ")+". Norms and grants (Enchiridion Indulgentiarum): "+AUTH]:[];
    const link="https://orante.net/o/?"+r.iso,pray="Mass and private devotions: "+link;
    const local="For local norms, dispensations, and transfers, ask your pastor or local ordinary.";
    /* one event per day: [dot] season: class (newer name). what binds. / bullets / one link */
    const binds=[hdo?(r.usHDO?"Holy Day of Obligation":"Holy Day on the universal list, not binding in the United States"):null,fastS?fastS.replace(/ abs/," Abs"):null].filter(Boolean).join(", ");
    const nu=r.cel.kind==="feast"?["Solemnity","Feast","Memorial"][r.cel.cls-1]:null;
    const head=sw+" "+r.season+": Class "+["I","II","III","IV"][r.cel.cls-1]+(nu?" ("+nu+")":"")+"."+(binds?" "+binds+".":"");
    /* the rest of what the Ordo shows for the day: the Mass, the newer calendar, patronage */
    const up=t=>t.charAt(0).toUpperCase()+t.slice(1);
    const ml=up(r.massLine.replace(/^Three Masses: /,"").replace(/^Mass of the feast \((.*)\)$/,"$1").replace(/^Proper Mass of the /,"Proper of the ").replace(/^Mass of the /,"").replace(/^Mass /,"").replace(/, or Common$/,", or the Common"));
    const noMass=/\bNo Mass\.?$/.test(ml);
    const mass="Mass: "+(noMass?"none today. "+dot(ml.replace(/\s*No Mass\.?$/,"")):dot(ml))+(r.choice?" "+dot(r.choice):"")+(r.comms.length?" Commemoration"+(r.comms.length>1?"s":"")+": "+r.comms.join("; ")+".":"");
    const marks=[r.ember?"Ember day":null,r.rogation?(r.markers.join("; ")||"Rogation day"):null,r.vigil?"Vigil":null,r.octave?"Within the Octave of "+r.octave:null].filter(Boolean).map(dot).join(" ");
    const nv=NOVUS[r.iso],nvFast=nv&&nv.fast&&!(/^Friday penance/.test(nv.fast)&&String(nv.rank).toLowerCase()==="solemnity")?nv.fast:null;
    const novus=nv?"Novus Ordo (USCCB): "+nv.name+", "+nv.rank+(nv.color?", "+nv.color:"")+"."+(nv.hdo?" Holy day of obligation (USA).":"")+(nv.note?" "+dot(nv.note):"")+(nvFast?" "+dot(nvFast):""):null;
    const patron=[r.cel.name,...r.comms].map(n=>{const x=SAINTS[n];return x&&x.patron_of?(/^[A-Z][^:;]{0,40}: /.test(x.patron_of)?"Patronage: "+dot(x.patron_of):n.replace(/,.*$/,"")+": patron of "+dot(x.patron_of)):null}).filter(Boolean).join(" ");
    const pts=[...indS,sx&&sx.blurb?dot(sx.blurb):null,fastS?dot(E.FASTLAW[r.fast]):null,marks||null,...r.notes.map(dot),mass,patron||null,(fastS||hdo||indS.length)?local:null].filter(Boolean);
    const desc=[head,...pts.map(t=>"\u2022 "+t),"\u2022 "+pray].join("\n");
    const h=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
    const html="<html><body><p>"+h(head)+"</p><ul>"+pts.map(t=>"<li>"+h(t)+"</li>").join("")+'<li><a href="'+link+'">Mass and private devotions</a></li></ul></body></html>';
    const title=r.cel.name.replace("Our Lord Jesus Christ","Our Lord, Jesus Christ");
    const fe={uid:"feast-"+r.iso+"@orante",dt,summary:sw+" "+title,desc,html,url:link,cat:"Orante/Feasts",
      alarms:[["Today: "+title+(fastS?". "+fastS:"")+(hdo&&r.usHDO?". Holy day of obligation":""),"PT6H"]].concat((r.cel.cls===1&&!r.isSunday)||r.fast||hdo?[["Tomorrow: "+title+(fastS?", "+fastS.toLowerCase():"")+(hdo&&r.usHDO?", holy day of obligation":""),"-PT6H"]]:[])};
    feasts.push(fe);all.push(fe);
    if(fastS){const ev={uid:"fast-"+r.iso+"@orante",dt,summary:"🍞 "+fastS+", "+why,desc:E.FASTLAW[r.fast]+"\n1917 Code: fast ages 21–59, one full meal and two small collations; abstinence from age 7, no flesh meat.\n"+local+"\n"+pray,cat:"Orante/Fasts",alarms:[["Tomorrow: "+fastS+" ("+why+")","-PT6H"]]};fasts.push(ev)}
    if(hdo){const ev={uid:"hdo-"+r.iso+"@orante",dt,summary:"✝ Holy day: "+title.split(" (")[0]+(r.usHDO?"":" (not binding in US)"),desc:hdo+" Mass obligatory; rest from servile work.\n"+local+"\n"+pray,cat:"Orante/HolyDays",alarms:[["Tomorrow is a holy day of obligation: "+title.split(" (")[0],"-PT6H"],["Today is a holy day of obligation: "+title.split(" (")[0],"PT6H"]]};holy.push(ev)}
    r.ind.forEach((x,i)=>{const ev={uid:"ind-"+r.iso+"-"+i+"@orante",dt,summary:"☩ Plenary: "+(x[3]||x[1]),desc:["\u2022 "+dot(x[1]),"\u2022 Norms and grants (Enchiridion Indulgentiarum): "+AUTH,"\u2022 "+local,"\u2022 "+pray].join("\n"),cat:"Orante/Indulgences"};ind.push(ev)});
  }
});
fs.mkdirSync(out,{recursive:true});
const tag=years.join("-");
const files=[["orante-feasts.ics","Orante · Feasts","Ordo 1962: daily celebration, rank, color, Mass notes.","#5A3B7A",feasts],
 ["orante-fasts.ics","Orante · Fasts","Fast and abstinence under the 1917 Code (stricter than US norms).","#8A3B1C",fasts],
 ["orante-holydays.ics","Orante · Holy days","Holy days of obligation, universal (1917) and US.","#B8933B",holy],
 ["orante-indulgences.ics","Orante · Indulgences","Plenary indulgences tied to dates (Enchiridion 1999).","#1D5C6E",ind],
 ["orante-all.ics","Orante","One entry a day: the feast, its colour and rank, a sentence on the saint, what binds, indulgences, and a link to the day's prayers.","#5A3B7A",all]];
files.forEach(f=>{fs.writeFileSync(path.join(out,f[0]),cal(f[1],f[2]+" Years: "+tag,f[3],f[4]));console.log(f[0],f[4].length,"events")});
