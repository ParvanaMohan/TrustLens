const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const OFF={tcs:['tcs.com'],infosys:['infosys.com'],wipro:['wipro.com'],google:['google.com','withgoogle.com'],amazon:['amazon.com','amazon.in','amazon.jobs'],microsoft:['microsoft.com'],accenture:['accenture.com'],cognizant:['cognizant.com'],ibm:['ibm.com'],deloitte:['deloitte.com'],hcl:['hcltech.com'],capgemini:['capgemini.com'],flipkart:['flipkart.com'],zoho:['zoho.com'],oracle:['oracle.com'],infosys_:['infosys.com']};
delete OFF.infosys_;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const PERSONAL=/^(gmail|yahoo|outlook|hotmail|rediffmail|proton|protonmail|icloud|live|ymail)\./;
const SHORT=/^(bit\.ly|tinyurl\.com|t\.ly|cutt\.ly|rb\.gy|shorturl\.at|is\.gd|goo\.gl)$/;
const BADTLD=/\.(xyz|top|click|work|icu|buzz|site|shop|link|vip|cfd|sbs|rest)$/;
const HANDLES=['ybl','ibl','axl','paytm','apl','upi','sbi','oksbi','okaxis','okicici','okhdfcbank','hdfcbank','icici','axisbank','pnb','boi','fbl','federal','kotak','idfcbank','indus','airtel','jio'];
const official=(d,b)=>OFF[b].some(o=>d===o||d.endsWith('.'+o));
const norm=d=>d.replace(/0/g,'o').replace(/1/g,'l').replace(/rn/g,'m');
function lookalike(d){for(const b in OFF){if(official(d,b))continue;const n=norm(d),tk=n.split(/[.\-]/);if(tk.includes(b)||(b.length>=5&&n.includes(b)))return b}return null}
function hostOf(u){try{return new URL(/^https?:/i.test(u)?u:'http://'+u).hostname.toLowerCase().replace(/^www\./,'').replace(/\.+$/,'')}catch(e){return''}}
var hostSigs=function(h){const s=[],b=lookalike(h);
 if(b)s.push({label:'Look-alike of the '+cap(b)+' website',w:35,hard:1,why:h+' imitates '+cap(b)+' but is not its official domain ('+OFF[b][0]+').'});
 else{const o=Object.keys(OFF).find(k=>official(h,k));if(o)s.push({label:'Official '+cap(o)+' domain',w:-12,official:1,why:h+' is a real '+cap(o)+' domain.'})}
 if(SHORT.test(h))s.push({label:'Shortened link',w:15,why:'Short links hide the real destination. Ask for the full company link.'});
 if(BADTLD.test(h))s.push({label:'Risky domain ending',w:12,why:h+' uses an ending often used for throw-away scam sites.'});
 if(/^\d+\.\d+\.\d+\.\d+$/.test(h))s.push({label:'Raw IP address link',w:20,why:'Real companies use proper domain names, not numeric addresses.'});
 if((h.match(/-/g)||[]).length>=3||/\d{4,}/.test(h))s.push({label:'Odd domain pattern',w:8,why:h+' has many hyphens or digits, common in fake sites.'});
 return s}
const UGC=/(^|\.)(docs\.google\.com|sites\.google\.com|drive\.google\.com|forms\.gle|forms\.office\.com|blogspot\.com|wixsite\.com|weebly\.com|webflow\.io|github\.io|netlify\.app|vercel\.app|carrd\.co|typeform\.com|jotform\.com|notion\.site|wordpress\.com|medium\.com)$/;
const hostSigs0=hostSigs;
hostSigs=function(h){let s=hostSigs0(h);if(UGC.test(h)){s=s.filter(x=>!x.official);s.push({label:'Page on a free or user-content website',w:12,why:'Anyone can create a page on '+h+'. A real company shows its own domain, so this is not proof of the company.'})}return s};
const KNOWN=/(^|\.)(linkedin\.com|internshala\.com|naukri\.com|indeed\.com|foundit\.in|glassdoor\.com|unstop\.com|ncs\.gov\.in)$/,GOV=/(^|\.)(gov\.in|nic\.in)$/,CHAT=/^(t\.me|wa\.me|telegram\.me|chat\.whatsapp\.com|api\.whatsapp\.com)$/;
function urlSigs(raw){let u;try{u=new URL(/^https?:/i.test(raw)?raw:'https://'+raw)}catch(e){return[]}
 const h=u.hostname.toLowerCase().replace(/^www\./,'').replace(/\.+$/,''),s=hostSigs(h),pq=decodeURIComponent((u.pathname+u.search).toLowerCase().replace(/%(?![0-9a-f]{2})/g,'')),ev=[raw.slice(0,90)];
 const trusted=s.some(x=>x.official||x.label==='Well-known job platform');
 if(!trusted){if(/(job|intern|career|offer|hiring|apply|recruit|placement|vacanc|walkin|wfh|workfromhome)/.test(h)&&!s.some(x=>x.label.startsWith('Look-alike')))s.push({label:'Domain built around hiring words',w:20,why:h+' is named after hiring words, which is typical of throw-away scam sites. Real companies use their own brand name.',ev:[h]});s.push({label:'Not a recognised company or job-platform domain',w:10,why:'TrustLens cannot confirm that this website belongs to a real employer. Find the company\'s own website yourself and compare.',ev:[h]})}
 if(/^http:/i.test(raw))s.push({label:'Not using https',w:8,why:'The link is not encrypted. Real hiring pages use https.',ev});
 if(u.username)s.push({label:'Link hides its real address with "@"',w:25,hard:1,why:'Text before "@" in a link is a trick that makes a fake site look like a real one.',ev});
 if(/(^|\.)xn--/.test(h))s.push({label:'Disguised look-alike characters in the domain',w:20,hard:1,why:'The domain uses special characters (punycode) to imitate a real website.',ev});
 if(h.split('.').length>=5)s.push({label:'Very long chain of subdomains',w:8,why:'Fake sites often bury a trusted name in a long address.',ev});
 const pm=pq.match(/(?:^|[\/\-_=?&.])(?:pay(?![-_]?(?:scale|roll|grade|band|slip))|payment|fee|fees|deposit|upi|qr|checkout)(?:$|[\/\-_=?&.])/);
 if(pm)s.push({label:'Link path asks for payment',w:30,hard:1,why:'Words like pay, fee or deposit in a hiring link mean money is being collected. Real employers never charge candidates.',ev:[pm[0].replace(/[\/\-_=?&.]/g,'')]});
 if((h==='docs.google.com'&&pq.startsWith('/forms'))||/^(forms\.gle|forms\.office\.com)$|(^|\.)(typeform|jotform)\.com$/.test(h))s.push({label:'Collects your details through a generic form',w:10,why:'Companies with real hiring processes use their own application portal. Forms are easy for anyone to create.',ev});
 if(CHAT.test(h))s.push({label:'Link moves you to a chat app',w:12,why:'Real recruiters use company email and portals, not only WhatsApp or Telegram.',ev});
 if(KNOWN.test(h)&&!GOV.test(h))s.push({label:'Well-known job platform',w:-6,why:'This is a real platform, but listings on it can still be fake. Check the employer separately.',ev});
 if(GOV.test(h))s.push({label:'Indian government website',w:-12,official:1,why:h+' is a government domain, which scammers cannot easily register.',ev});
 return s}
const TL={upi:'UPI ID',email:'Email',phone:'Phone',link:'Website',text:'Message'};
const DEMO=[{t:'upi',k:'internfee.hr@ybl',n:9,d:'Asked ₹1,500 as a "registration fee" for a fake TCS internship.'},{t:'upi',k:'jobconfirm@paytm',n:6,d:'"Refundable security deposit" for work-from-home data entry.'},{t:'upi',k:'trainingfee.reg@okaxis',n:4,d:'Training fee for a "guaranteed placement".'},{t:'phone',k:'9876543210',n:7,d:'Fake HR on WhatsApp promising 100% selection without interview.'},{t:'email',k:'tcs.hr2024@gmail.com',n:5,d:'Fake TCS offer letters sent from a Gmail address.'},{t:'link',k:'tcs-careers-apply.top',n:12,d:'Look-alike TCS careers page that collects fees.'},{t:'text',k:'Congratulations! You are selected for Software Intern at TCS. No interview needed. Pay registration fee to confirm within 24 hours',n:14,d:'Reworded "no interview, pay a fee" offer going around among students.'}];
const UPIRE=/\b[\w.\-]{2,}@(?:ok\w+|ybl|ibl|axl|paytm|apl|upi|sbi|hdfcbank|icici|axisbank|pnb|fbl)\b(?!\.)/gi;
const URLRE=/(?:https?:\/\/|www\.)[^\s)>\]]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|in|org|net|co|io|xyz|top|click|work|icu|buzz|site|online|shop|link|info|live|vip|club|cfd|sbs|rest)\b(?:\/[^\s]*)?/gi;
function reports(){try{return JSON.parse(localStorage.getItem('tl_rep2')||'[]')}catch(e){return[]}}
function allReports(){const m={};[...DEMO.map(x=>({...x,src:'demo'})),...reports().map(x=>({...x,src:'you'}))].forEach(x=>{const id=x.t+'|'+x.k;if(m[id]){m[id].n+=x.n;if(!m[id].srcs.includes(x.src))m[id].srcs.push(x.src)}else m[id]={...x,srcs:[x.src]}});return Object.values(m)}
function entities(t){const lo=t.toLowerCase(),u=x=>[...new Set(x)];
 const ph=[...t.replace(/(\d)[\s-](?=\d)/g,'$1').matchAll(/(?<!\d)(?:\+?91)?([6-9]\d{9})(?!\d)/g)].map(m=>m[1]);
 const hs=[...t.matchAll(URLRE)].filter(m=>t[m.index-1]!=='@').map(m=>hostOf(m[0].replace(/[.,;:!?]+$/,''))).filter(h=>h.includes('.'));
 return{upi:u([...lo.matchAll(UPIRE)].map(m=>m[0])),email:u([...lo.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)].map(m=>m[0])),phone:u(ph),host:u(hs)}}
const sh=t=>{const w=t.toLowerCase().replace(/[^a-z0-9\u0d00-\u0d7f\u0900-\u097f ]+/g,' ').split(/\s+/).filter(Boolean),o=new Set();for(let i=0;i+2<w.length;i++)o.add(w[i]+' '+w[i+1]+' '+w[i+2]);return o};
const sim=(a,b)=>{if(!a.size||!b.size)return 0;let i=0;a.forEach(x=>b.has(x)&&i++);return i/Math.min(a.size,b.size)};
function lookup(e,text){const out=[],st=text&&text.trim().split(/\s+/).length>=8?sh(text):null;
 allReports().forEach(r=>{let hit=0;if(r.t==='upi')hit=e.upi.includes(r.k);else if(r.t==='email')hit=e.email.includes(r.k);else if(r.t==='phone')hit=e.phone.includes(r.k);else if(r.t==='link')hit=e.host.some(h=>h===r.k||h.endsWith('.'+r.k));else if(st){const b=sh(r.k);hit=b.size>=6&&sim(st,b)>=0.5}
  if(hit)out.push(r)});return out}
function alertSig(al){const n=al.reduce((a,x)=>a+x.n,0);return{label:'Matches a scam that others reported',w:50,hard:1,why:'Found '+al.length+' match'+(al.length>1?'es':'')+' in the Scam alerts list ('+n+' report'+(n>1?'s':'')+' in total). Example: '+al[0].d,ev:al.slice(0,3).map(x=>x.k.slice(0,60))}}
function saveReport(u,desc,amt){const e=entities(u||''),L=reports(),d=(desc||'').replace(/\s+/g,' ').slice(0,160),dt=new Date().toISOString().slice(0,10),add=(t,k)=>L.push({t,k,n:1,d:d||'Reported from this device',date:dt});
 e.upi.forEach(k=>add('upi',k));e.email.forEach(k=>add('email',k));e.phone.forEach(k=>add('phone',k));e.host.forEach(k=>add('link',k));
 if(u&&!e.upi.length&&!e.email.length&&!e.phone.length&&!e.host.length){const h=hostOf(u);if(h.includes('.'))add('link',h)}
 if((desc||'').trim().split(/\s+/).length>=8)add('text',desc.trim().replace(/\s+/g,' ').slice(0,400));
 try{localStorage.setItem('tl_rep2',JSON.stringify(L))}catch(x){}}
function drawAlerts(){const q=($('#af').value||'').trim().toLowerCase();let L=allReports().sort((a,b)=>b.n-a.n);if(q)L=L.filter(r=>(r.k+' '+r.d).toLowerCase().includes(q));
 $('#al').innerHTML=L.length?L.map(r=>'<div class="alert"><span class="badge">'+TL[r.t]+'</span><b>'+esc(r.k.length>90?r.k.slice(0,90)+'…':r.k)+'</b><div>Reported <b>'+r.n+'</b> time'+(r.n>1?'s':'')+' · '+(r.srcs.includes('you')?'includes reports from this device':'demo entry')+'</div><div class="mu">'+esc(r.d)+'</div></div>').join(''):'<p class="mu">'+(q?'No reports found for that. That does not mean it is safe.':'No reports yet.')+'</p>'}
const NEG=/\b(no|zero|without|never ask(?:s)? for|never charges?)\s+(?:\w+\s+){0,2}(fee|fees|payment|money|charges?|deposit)\b/gi;
const RULES=[
['Asks you to pay money',40,'Genuine employers never charge for an internship or job. Fees called "refundable" are still a classic scam.',1,/\b(?:registration|training|security|refundable|processing|kit|laptop|onboarding|admin|verification|certificate|certification|joining|course|application|token|caution|bond|courier|id card|insurance|gst|tax|advance|software|interview|document|background check|uniform|login|booking|membership)\s*(?:fee|fees|deposit|charges?|amount)\b|\b(?:pay|send|transfer|deposit)\b[^.\n]{0,30}(?:₹|rs\.?|inr)\s*\d|(?:₹|rs\.?|inr)\s*\d[\d,]*\s*(?:is\s*)?(?:required|mandatory|to\s*confirm|to\s*secure|to\s*block)|\bfee\s*(?:is\s*)?(?:mandatory|required|refundable)|രജിസ്ട്രേഷൻ\s*ഫീ|പണം\s*അടയ്|रजिस्ट्रेशन\s*फ[ीि]स|फीस\s*जमा/gi,1],
['Asks for OTP, PIN, card or password',45,'No recruiter needs these. Sharing them lets someone empty your account.',1,/\b(?:otp|cvv|password|card number|net\s*banking|atm pin|upi pin)\b/gi],
['Mentions a payment app, QR code or payment link',30,'Hiring never needs a QR code, payment link or Google Pay/PhonePe/Paytm transfer. Payment channels in an offer are a scam signal.',1,/\b(?:scan\s+(?:the\s+)?qr|payment\s+link|pay\s+(?:via|through|using|on)|google\s*pay|gpay|phonepe|paytm)\b/gi,1],
['Contains a UPI payment ID',30,'A UPI ID inside a job offer shows money is being collected, and real employers do not collect money from candidates.',1,/\b[\w.\-]{2,}@(?:ok\w+|ybl|ibl|axl|paytm|apl|upi|sbi|hdfcbank|icici|axisbank|pnb|fbl)\b(?!\.)/gi],
['Asks you to contact a personal mobile number',8,'Real recruiters contact you from a company email or official portal. A personal number is easy to fake and hard to trace.',0,/\b(?:contact|call|message|whatsapp|text)\b[^.\n]{0,30}(?:\+?91[\s-]?)?[6-9]\d{9}\b/gi],
['Asks for ID or bank documents',10,'Aadhaar, PAN or bank details should only go through an official HR portal after a verified offer.',0,/\b(?:aadhaar|aadhar|pan card|bank (?:account|details|passbook))\b/gi],
['Pressure and urgency',12,'Scammers rush you so you cannot check. Real offers allow time to verify.',0,/\b(?:urgent(?:ly)?|immediately|within\s*(?:24|12|2)\s*hours?|last\s*chance|limited\s*(?:seats|slots|vacancies)|hurry|today\s*only|confirm\s*(?:now|today)|offer\s*expires?)\b/gi],
['Guaranteed selection or no interview',20,'Real selection involves an interview or assessment. "100% guaranteed" is a red flag.',0,/\b(?:100%\s*(?:guaranteed|placement|selection|job)|guaranteed\s*(?:job|placement|selection|offer)|no\s*interview|without\s*(?:any\s*)?interview|selected\s*without|direct\s*(?:selection|joining))\b/gi],
['Unrealistic easy earnings',18,'Big daily pay for simple tasks (like liking videos) is a known scam pattern.',0,/\b(?:earn|income|payout)\b[^.\n]{0,25}(?:₹|rs\.?)\s*\d[\d,]*\s*(?:\/|per|a)\s*(?:day|hour|task|week)|\b(?:daily|weekly)\s*(?:payout|income|payment)|\b(?:like|follow|rate)\s+(?:videos?|pages?|products?)|work\s*from\s*home[^.\n]{0,30}(?:₹|rs\.?)\s*\d{4,}/gi],
['Pushes you to a chat app',8,'Real recruiters use company email and official portals, not only WhatsApp or Telegram.',0,/\b(?:whatsapp|telegram)\b[^.\n]{0,40}\b(?:only|contact|message|apply|join)\b|\bjoin\s*(?:our\s*)?(?:telegram|whatsapp)\b|\bon\s+(?:whatsapp|telegram)\b/gi],
['Has an interview or assessment process',-10,'Real hiring involves screening. This message mentions it.',0,/\b(?:(?<!no )(?<!without )(?<!without any )interview|technical round|hr round|assessment|aptitude test|screening|shortlisted)\b/gi],
['States that no money is charged',-10,'The message says no fee is charged. Scammers can say this too, so it counts only a little.',0,NEG,0],
['Has concrete job details',-6,'Job ID, joining date, reporting manager or location make an offer traceable.',0,/\b(?:reporting\s*(?:manager|to)|job\s*(?:id|code)|ref(?:erence)?\.?\s*(?:no|number|id)|date of joining|joining date|work location|probation|notice period)\b/gi]];
function finish(sigs,n){
 const seen={};sigs=sigs.filter(x=>seen[x.label]?0:(seen[x.label]=1));
 const sum=sigs.reduce((a,x)=>a+x.w,0),hard=sigs.some(x=>x.hard&&x.w>0),off=sigs.some(x=>x.official),pos=sigs.reduce((a,x)=>a+(x.w>0?x.w:0),0),ng=sigs.filter(x=>x.w<0).length;
 const raw=8+sum;let sc=Math.max(0,Math.min(100,raw)),note='';
 if(!hard){if(sc>48){sc=48;note='No hard red flag was found, so the score is capped at 48. Only a fee demand, payment ID, OTP/PIN request or look-alike domain can make a "Likely scam".'}else if(pos>=15&&sc<25){sc=25;note='Warning signs add up to '+pos+' points, so the score is raised to at least 25.'}}
 else if(off){sc=Math.min(Math.max(sc,40),54);note='A hard red flag was found, but the sender also matches the official company domain, so the result is "Needs verification" rather than "Likely scam".'}
 else if(sc<60){sc=60;note='A hard red flag sets the minimum score to 60.'}
 const v=sc<25?((ng>=2||off)?['Looks legitimate','ok']:['Unverified: check before trusting','wa']):sc<55?['Needs verification','wa']:['Likely scam','bad'];
 const conf=n<60?'Low':(sigs.length>=4||(hard&&sigs.length>=2))?'High':'Medium';
 return{sc,v,conf,sigs,hard,raw,note}}
function normText(t){return String(t).replace(/\r/g,'').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u00a0/g,' ')
 .replace(/(\w)\s*@\s*(\w)/g,'$1@$2').replace(/(\w)\s+\.(com|in|org|net|co|io)\b/gi,'$1.$2')
 .replace(/\b(?:rs|inr|rupees?)\.?\s*(?=\d)/gi,'₹').replace(/(^|\s)[?¥](?=\d[\d,]{2,})/g,'$1₹')
 .replace(/\s*\n\s*/g,' ').replace(/[ \t]{2,}/g,' ').trim()}
function analyse(t){t=normText(t);
 const sigs=[],rg=[],blank=t.replace(NEG,m=>' '.repeat(m.length));
 RULES.forEach(([label,w,why,hard,re,neg])=>{const src=neg?blank:t;let m,hit=0,ev=[];re.lastIndex=0;
  while((m=re.exec(src))){hit=1;if(ev.length<3&&!ev.includes(m[0].trim()))ev.push(m[0].trim());rg.push([m.index,m.index+m[0].length,w>0?'bad':'good']);if(!m[0].length)re.lastIndex++}
  if(hit)sigs.push({label,w,why,hard,ev})});
 const brands=Object.keys(OFF).filter(b=>new RegExp('\\b'+b+'\\b','i').test(t));
 let pers=0,off=0,look=null,ofu=0;const E={p:[],o:[],l:[]};
 [...t.matchAll(/[\w.+-]+@([\w-]+(?:\.[\w-]+)+)/g)].forEach(m=>{const d=m[1].toLowerCase();let c;
  if(PERSONAL.test(d)){pers=1;c='bad';E.p.push(m[0])}else if(brands.some(b=>official(d,b))){off=1;c='good';E.o.push(m[0])}else if(lookalike(d)){look=lookalike(d);c='bad';E.l.push(m[0])}
  if(c)rg.push([m.index,m.index+m[0].length,c])});
 if(pers)sigs.push({label:'Free personal email used by a "recruiter"',w:15,why:'Companies recruit from their own domain, not Gmail, Yahoo or similar.',ev:E.p});
 if(pers&&brands.length)sigs.push({label:'Claims to be '+cap(brands[0])+' but uses a free email',w:20,why:'A real '+cap(brands[0])+' recruiter would write from '+OFF[brands[0]][0]+'.',ev:E.p});
 if(off)sigs.push({label:'Sender email matches the official company domain',w:-20,official:1,why:'The email domain belongs to the company named in the message.',ev:E.o});
 if(look)sigs.push({label:'Email domain imitates '+cap(look),w:35,hard:1,why:'The sender domain looks like '+cap(look)+' but is not its official domain.',ev:E.l});
 const hs=new Set();
 [...t.matchAll(/(?:https?:\/\/|www\.)[^\s)>\]]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|in|org|net|co|io|xyz|top|click|work|icu|buzz|site|online|shop|link|info|live|vip|club|cfd|sbs|rest)\b(?:\/[^\s]*)?/gi)].forEach(m=>{
  if(t[m.index-1]==='@')return;const h=hostOf(m[0]);if(!h.includes('.')||hs.has(h))return;hs.add(h);
  const s=hostSigs(h).map(x=>({...x,ev:[m[0]]}));if(s.some(x=>x.official))ofu=1;sigs.push(...s);rg.push([m.index,m.index+m[0].length,s.some(x=>x.w>0)?'bad':s.some(x=>x.w<0)?'good':'']);});
 if(brands.length&&!off&&!ofu)sigs.push({label:'Names '+cap(brands[0])+' but shows no official email or website',w:10,why:'Scammers borrow big company names. Nothing here proves the message really comes from '+cap(brands[0])+'.',ev:[cap(brands[0])]});
 if(!sigs.some(x=>x.label.startsWith('Has an interview'))){const re=/\b(?:you\s+(?:have\s+been|are|were)\s+(?:selected|shortlisted|chosen)|your\s+(?:resume|profile|cv)\s+(?:has\s+been\s+)?(?:selected|shortlisted)|selected\s+based\s+on\s+your\s+(?:resume|profile|cv))\b/gi;let m,ev=[];while((m=re.exec(t))){ev.push(m[0]);rg.push([m.index,m.index+m[0].length,'bad'])}if(ev.length)sigs.push({label:'Says you are selected, but mentions no interview or assessment',w:15,why:'Real selection follows screening. Being "selected" from just a resume or profile is a common scam opening.',ev})}
 const al=lookup(entities(t),t);if(al.length)sigs.push(alertSig(al));
 return{...finish(sigs,t.trim().length),rg,text:t,len:t.trim().length,alerts:al}}
function hl(t,rg){rg=rg.filter(r=>r[2]).sort((a,b)=>a[0]-b[0]);let o='',p=0;
 for(const[a,b,c]of rg){if(a<p)continue;o+=esc(t.slice(p,a))+'<mark class="'+c+'">'+esc(t.slice(a,b))+'</mark>';p=b}
 return o+esc(t.slice(p))}
const UPINOTE='<div class="card"><h3>About UPI checks</h3><ul><li>TrustLens cannot confirm that a UPI ID exists or who owns it. Only your bank or UPI app shows the registered name when you enter the ID.</li><li>An ID that is not in the Scam alerts list is not proof of safety. New scams have no reports yet.</li><li>If this payment is for an internship, job, training or "registration", do not pay. Genuine employers never charge candidates.</li></ul></div>';
function adv(r){
 if(r.sc<25)return '<div class="note"><h3>🛡️ Before You Proceed, Verify Independently</h3><p>Even though this offer has a very low risk score, please verify its authenticity before proceeding.</p><p><b>Contact the company</b> using the email address or phone number listed on its official website, <b>check that the recruiter\'s email domain matches</b> the company\'s domain, and <b>confirm that the job or internship opportunity is listed on an official careers page</b>. Be cautious of <b>upfront payment requests</b>, <b>unrealistic promises</b>, or <b>pressure to act immediately</b>.</p><p class="fine">A low risk score does not guarantee that an offer is genuine. Always verify before you trust.</p></div>';
 return '<div class="note hi"><h3>🔎 Before Making a Final Decision</h3><p>'+(r.sc>=55?'This offer has been flagged as high risk based on the information provided. However, a high risk score does not necessarily mean the company itself is fraudulent, as legitimate companies can also be impersonated by scammers.':'This offer has been flagged for a closer look based on the information provided. However, a flag does not necessarily mean the company itself is fraudulent, as legitimate companies can also be impersonated by scammers.')+'</p><p>Before drawing a conclusion, <b>contact the company directly</b> using the contact details on its official website, <b>verify the recruiter\'s identity</b>, and <b>confirm the offer</b> through the company\'s official HR or careers department. <b>Avoid making payments or sharing sensitive personal information</b> until the opportunity has been independently verified.</p></div>'}
function render(el,r,opt={}){
 if(opt.short){el.innerHTML='<div class="verdict wa"><div class="t">Not enough to judge</div><p>Paste the full message, email or offer letter text so TrustLens can look at the details.</p></div>';return}
 const pos=r.sigs.filter(x=>x.w>0).sort((a,b)=>b.w-a.w),neg=r.sigs.filter(x=>x.w<0),zero=r.sigs.filter(x=>!x.w),unv=r.v[0].startsWith('Unverified');
 const msg=unv?'Nothing alarming was found, but nothing proves the offer is real either. Verify the company and the sender before you act.':{ok:'No hard red flags, and the offer shows real trust signs. Still confirm on the official careers page before sharing documents.',wa:'Some signs need a closer look. Verify through official channels before you pay or share anything.',bad:'Do not pay or share documents. Real internships and jobs never ask for money.'}[r.v[1]];
 const row=x=>{const ev=x.ev&&x.ev.length?'<div class="ev">Found: '+x.ev.slice(0,3).map(e=>'“'+esc(e.slice(0,90))+'”').join(' · ')+'</div>':'';
  const why=(x.w>0?'<b>+'+x.w+' points</b> because ':x.w<0?'<b>'+Math.abs(x.w)+' points removed</b> because ':'<b>No points:</b> ')+esc(x.why);
  return '<div class="sig"><div class="pts '+(x.w>0?'p':x.w<0?'n':'z')+'">'+(x.w>0?'+'+x.w:x.w)+'</div><div><b>'+esc(x.label)+'</b>'+ev+'<div class="because">'+why+'</div></div></div>'};
 let h='<div class="verdict '+r.v[1]+'" role="status"><div class="mu">Risk score</div><div class="t">'+r.v[0]+' · '+r.sc+'/100</div><div class="bar"><i style="left:'+r.sc+'%"></i></div><div class="mu">Confidence: '+r.conf+'</div><p>'+msg+'</p></div>';
 h+=adv(r);if(opt.extra)h+=opt.extra;if(opt.upi)h+=UPINOTE;
 const lst=r.v[1]==='ok'?['Why it looks genuine',neg]:pos.length?['Why TrustLens flags this',pos.slice(0,4)]:0;
 if(lst)h+='<div class="card sum"><h3>'+lst[0]+'</h3><ul>'+lst[1].map(x=>'<li><b>'+esc(x.label)+'</b> ('+(x.w>0?'+':'')+x.w+')</li>').join('')+'</ul></div>';
 if(opt.text)h+='<div class="card"><h3>Your message, highlighted</h3><div class="msg">'+hl(r.text,r.rg)+'</div><p class="mu"><mark class="bad">warning sign</mark> <mark class="good">trust sign</mark></p></div>';
 h+='<div class="card"><h3>Point by point: why each score</h3>'+(r.sigs.length?r.sigs.slice().sort((a,b)=>b.w-a.w).map(row).join(''):'<p class="mu">No signals found in this text.</p>')+'</div>';
 h+='<div class="card"><h3>How the score was calculated</h3><div class="calc">8 (starting point)'+r.sigs.filter(x=>x.w).map(x=>x.w>0?' + '+x.w:' − '+(-x.w)).join('')+' = '+r.raw+'</div>'+(r.note?'<p class="mu">'+esc(r.note)+'</p>':'')+'<p>Final score: <b>'+r.sc+'/100</b> · 0–24 looks legitimate · 25–54 needs verification · 55+ likely scam</p></div>';
 if(opt.link)h+='<div class="card"><h3>Verify this link yourself</h3><ul><li>Do not enter details or payments on the page until you are sure.</li><li>Search the company name plus "careers" and check the same role appears on its official site.</li><li>Check that the company\'s own website links to this page.</li><li>TrustLens cannot open the page or look up domain age, so a clean result is not proof.</li></ul></div>';
 if(opt.shot)h+='<div class="card"><h3>About screenshot analysis</h3><ul><li>TrustLens reads only the text in the image. It cannot check logos, signatures, fonts or whether the image was edited.</li><li>Check the sender\'s email, number and any link separately in the other tabs.</li></ul></div>';
 if(opt.ocr!=null&&opt.ocr<65)h='<div class="verdict wa"><b>The image text was hard to read ('+Math.round(opt.ocr)+'% confidence).</b> Check the extracted text and correct mistakes, then analyse again for a more reliable result.</div>'+h;
 if(r.alerts&&r.alerts.length)h='<div class="verdict bad" role="alert"><div class="t">⚠ Warning: reported as a scam</div><ul>'+r.alerts.slice(0,5).map(a=>'<li><span class="badge">'+TL[a.t]+'</span><b>'+esc(a.k.slice(0,70))+'</b> · reported '+a.n+' time'+(a.n>1?'s':'')+'<br><span class="mu">'+esc(a.d)+'</span></li>').join('')+'</ul><p class="mu">From the Scam alerts list. Do not pay or reply to the sender.</p></div>'+h;
 const rp='TrustLens analysis\nVerdict: '+r.v[0]+' ('+r.sc+'/100, confidence '+r.conf+')\n\n'+r.sigs.map(x=>(x.w>0?'+':'')+x.w+' | '+x.label+' | '+x.why+(x.ev&&x.ev.length?' | Found: '+x.ev.join('; '):'')).join('\n')+(opt.text?'\n\nMessage:\n'+r.text:'')+'\n\nAdvisory result from the TrustLens prototype.';
 if(r.v[1]!=='ok')h+='<div class="card"><h3>If it turns out to be a scam: report it</h3><p class="mu">Do not pay, and do not reply to the sender.</p><div class="row"><a class="btn" href="https://cybercrime.gov.in" target="_blank" rel="noopener">Report on cybercrime.gov.in</a><a class="btn s" href="tel:1930">Call 1930</a><button class="btn s" id="torep">Create complaint draft</button><button class="btn s" id="cpa">Copy this analysis</button></div><ul><li>If you already paid: call <b>1930</b> and tell your bank immediately.</li><li>Use Report and Block inside WhatsApp, Telegram, LinkedIn or your email app.</li><li>Keep screenshots, receipts and chats as evidence. Do not delete anything.</li><li>Check ncs.gov.in for verified openings.</li></ul></div>';
 el.innerHTML=h;const b=$('#torep');if(b)b.onclick=()=>{go('rep');if(opt.text)$('#rt').value=r.text.slice(0,600);const u=(r.text||'').match(/[\w.\-]{2,}@(?:ok\w+|ybl|ibl|axl|paytm|apl|upi|sbi)\b/i);if(u)$('#ru').value=u[0]};
 const c=$('#cpa');if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText(rp);c.textContent='Copied ✓'}catch(e){c.textContent='Copy failed'}}}
function go(t){$$('section').forEach(s=>s.classList.toggle('on',s.id===t));$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));if(t==='alerts')drawAlerts();scrollTo(0,0)}
$$('nav button').forEach(b=>b.onclick=()=>go(b.dataset.t));
const SAMPLES=[
"Congratulations! You are selected for Software Intern at TCS. No interview needed. Pay ₹1,500 registration fee (refundable) to UPI internfee.hr@ybl within 24 hours to confirm. Contact tcs.hr2024@gmail.com on WhatsApp.",
"Ningal selected aayi! Work from home, earn ₹5000 per day, 100% guaranteed job. Join telegram now, urgent. Training fee ₹999 pay cheyyuka, send Aadhaar and bank details.",
"Dear Anjali, we are pleased to offer you the Software Engineering Intern role at Zoho (job ID INT-2291). Stipend ₹25,000/month for 6 months, joining date 5 Jan, reporting manager Rahul. Selection followed your technical round and HR round. Zoho never asks for money at any stage. Reply from hr@zoho.com to accept. Details: https://www.zoho.com/careers",
"Infosys internship drive: your online assessment is scheduled on 20 Dec. Complete the aptitude test at https://www.infosys.com/careers. No fee is charged at any stage. Queries: campus@infosys.com"];
$$('[data-s]').forEach(b=>b.onclick=()=>{$('#txt').value=SAMPLES[b.dataset.s];$('#go').click()});
$('#go').onclick=()=>{const t=$('#txt').value;if(t.trim().length<20)return render($('#out1'),0,{short:1});render($('#out1'),analyse(t),{text:1});$('#out1').scrollIntoView({behavior:'smooth'})};
$('#clr').onclick=()=>{$('#txt').value='';$('#out1').innerHTML=''};
$('#txt').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))$('#go').click()});
function checkPay(v){v=v.trim();let sigs=[],kind='upi',alerts=[];
 if(/^[\w.\-]{2,}@[a-z]+$/i.test(v)){v=v.toLowerCase();const[n,h]=v.split('@');
  sigs.push({label:'You are being asked to pay through a UPI ID',w:45,hard:1,why:'Real employers never collect money from candidates. TrustLens cannot confirm who owns a UPI ID, so an ID with no reports is not proof of safety.',ev:[v]});
  if(/^\d{10}$/.test(n))sigs.push({label:'Looks like a personal mobile number, not a company account',w:0,why:'This ID looks like a personal mobile number. Companies do not collect fees through personal accounts.',ev:[v]});
  if(!HANDLES.includes(h))sigs.push({label:'Unusual UPI handle',w:0,why:'@'+h+' is not a commonly used UPI bank handle.'});
  if(/internfee|regfee|jobfee|training|placement|recruit|hiring|career|offer|intern|\bhr\b|[._-]hr|hr[._-]/.test(n))sigs.push({label:'Payee name contains job or fee words',w:0,why:'Genuine companies do not collect fees through personal-looking UPI IDs.'});
  alerts=lookup({upi:[v],email:[],phone:[],host:[]},'');if(alerts.length)sigs.push(alertSig(alerts));
  if(!alerts.length)sigs.push({label:'Not in the Scam alerts list',w:0,why:'No one has reported this ID here yet. That is not proof it is safe: a new scam ID has no reports.'});
 }else{const h=hostOf(v);if(!h||!h.includes('.'))return null;kind='link';sigs=urlSigs(v);alerts=lookup({upi:[],email:[],phone:[],host:[h]},'');if(alerts.length)sigs.push(alertSig(alerts));
  if(!sigs.length)sigs.push({label:'No red flags in the address',w:0,why:'Domain age and reputation need a live lookup. Open the company site by typing its address yourself.'})}
 const r=finish(sigs,100);r.kind=kind;r.alerts=alerts;if(kind==='upi')r.v=alerts.length?['Reported scam','bad']:['High risk: do not pay','bad'];return r}
$('#pgo').onclick=()=>{const v=$('#pv').value.trim();if(!v)return;let r=checkPay(v);
 if(!r)return $('#out2').innerHTML='<div class="verdict wa"><div class="t">Enter a link or UPI ID</div><p>Example: https://company.com/careers or name@bank</p></div>';
 const x=$('#pt').value.trim(),o={link:r.kind==='link',upi:r.kind==='upi'};
 if(x.length>=20){const a=analyse(x),m=finish([...r.sigs,...a.sigs],x.length);m.rg=a.rg;m.text=x;m.kind=r.kind;m.alerts=(r.alerts||[]).concat(a.alerts||[]);r=m;o.text=1}
 render($('#out2'),r,o)};
$$('[data-p]').forEach(b=>b.onclick=()=>{$('#pv').value=b.dataset.p;$('#pgo').click()});
$('#pv').addEventListener('keydown',e=>{if(e.key==='Enter')$('#pgo').click()});
$('#rg').onclick=()=>{const u=$('#ru').value.trim(),a=$('#ra').value.trim();
 if($('#rs').checked)saveReport(u,$('#rt').value.trim(),a);
 const d=$('#rd').value?new Date($('#rd').value).toLocaleString():'(date/time)';
 const txt='To,\nThe Officer,\nCyber Crime Cell / National Cyber Crime Reporting Portal\n\nSubject: Complaint about an online internship/job offer fraud\n\nSir/Madam,\n\nI wish to report an online fraud. Incident: '+$('#rk').value+'.\nDate and time: '+d+'\n'+(a&&a!=='0'?'Amount lost: ₹'+a+'\n':'')+'Scammer details (UPI/phone/email/link): '+(u||'(add details)')+'\n\nWhat happened:\n'+($('#rt').value.trim()||'(describe in order)')+'\n\nI have attached screenshots of the messages, payment receipt and profile of the sender. I request you to take action and help recover my money.\n\nName:\nContact number:\nDate:';
 $('#out3').innerHTML='<div class="card"><h3>Complaint draft</h3><div class="msg" id="draft">'+esc(txt)+'</div><button class="btn" id="cp">Copy draft</button></div><div class="card"><h3>Do these now</h3><ul><li>If you paid, call <b>1930</b> (cyber crime helpline) and tell your bank immediately.</li><li>File the complaint at <b>cybercrime.gov.in</b> with your evidence.</li><li>Keep screenshots, receipts, UPI transaction ID and chat history. Do not delete anything.</li><li>Change passwords and stop talking to the scammer.</li></ul></div>';
 $('#out3').insertAdjacentHTML('afterbegin',$('#rs').checked?'<div class="verdict ok"><b>Saved to Scam alerts.</b> Future checks on this device will warn about it.</div>':'');
 $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(txt);$('#cp').textContent='Copied ✓'}catch(e){const r=document.createRange();r.selectNode($('#draft'));getSelection().removeAllRanges();getSelection().addRange(r)}};
 $('#out3').scrollIntoView({behavior:'smooth'})};

let shotFiles=[],tessP=null,lastConf=null;
function drawThumbs(){$('#thumbs').innerHTML=shotFiles.map((x,i)=>'<div class="th"><img src="'+x.u+'" alt="Screenshot '+(i+1)+'"><button data-i="'+i+'" aria-label="Remove screenshot '+(i+1)+'">×</button></div>').join('');$$('#thumbs button').forEach(b=>b.onclick=()=>{shotFiles.splice(+b.dataset.i,1);drawThumbs()});$('#sstat').textContent=shotFiles.length?shotFiles.length+' screenshot'+(shotFiles.length>1?'s':'')+' ready':''}
function addShots(list){[...list].filter(f=>f&&/^image\//.test(f.type)).forEach(f=>{if(shotFiles.length<8)shotFiles.push({f,u:URL.createObjectURL(f)})});drawThumbs()}
$('#sf').onchange=e=>{addShots(e.target.files);e.target.value=''};
addEventListener('paste',e=>{const its=[...((e.clipboardData&&e.clipboardData.items)||[])].filter(i=>i.type.startsWith('image/'));if(its.length){go('shot');addShots(its.map(i=>i.getAsFile()))}});
$('#sclr').onclick=()=>{shotFiles=[];drawThumbs();$('#out4').innerHTML='';$('#stwrap').style.display='none';$('#st').value=''};
function loadTess(){if(window.Tesseract)return Promise.resolve();return tessP||(tessP=new Promise((ok,no)=>{const e=document.createElement('script');e.src='https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js';e.onload=ok;e.onerror=()=>{tessP=null;no(new Error('load'))};document.head.appendChild(e)}))}
async function prep(f){try{const bm=await createImageBitmap(f),k=Math.min(3,Math.max(1,1800/bm.width)),c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);const x=c.getContext('2d');x.filter='grayscale(1) contrast(1.25)';x.drawImage(bm,0,0,c.width,c.height);return c}catch(e){return f}}
function miniCard(parts){return '<div class="card"><h3>Screenshot by screenshot</h3>'+parts.map((p,i)=>{p=p.trim();const n='<div class="pts z">'+(i+1)+'</div>';if(p.length<20)return '<div class="sig">'+n+'<div><b>Screenshot '+(i+1)+'</b><div class="mu">Could not read enough text from this image.</div></div></div>';const a=analyse(p),fl=a.sigs.filter(x=>x.w>0).sort((x,y)=>y.w-x.w).slice(0,3).map(x=>x.label);return '<div class="sig">'+n+'<div><b>Screenshot '+(i+1)+'</b> <span class="vc '+a.v[1]+'">'+esc(a.v[0])+' · '+a.sc+'/100</span><div class="mu">'+(fl.length?'Main flags: '+esc(fl.join(' · ')):'No warning signs found in this screenshot.')+'</div></div></div>'}).join('')+'<p class="mu">The overall result above combines all screenshots, since scams often show up across several messages.</p></div>'}
function shotReport(t,cf){const body=t.replace(/--- Screenshot \d+ ---/g,'').trim();if(body.length<20){$('#out4').innerHTML='<div class="verdict wa"><div class="t">Not enough text</div><p>TrustLens could not read enough text. Try clearer, larger screenshots, or type or paste the text in the box.</p></div>';return}
 const parts=t.split(/--- Screenshot \d+ ---/);render($('#out4'),analyse(body),{text:1,shot:1,ocr:cf,extra:parts.length>2?miniCard(parts.slice(1)):''});$('#out4').scrollIntoView({behavior:'smooth'})}
$('#sgo').onclick=async()=>{if(!shotFiles.length){$('#sstat').textContent='Add at least one image first.';return}
 const st=m=>$('#sstat').textContent=m,n=shotFiles.length;let cur=0;st('Loading text reader (needs internet the first time)…');
 try{await loadTess();const w=await Tesseract.createWorker($('#sl').value,1,{logger:m=>{if(m.status==='recognizing text')st('Reading screenshot '+(cur+1)+' of '+n+'… '+Math.round(m.progress*100)+'%')}});
  const res=[];for(cur=0;cur<n;cur++){const{data}=await w.recognize(await prep(shotFiles[cur].f));res.push({text:data.text.trim(),conf:data.confidence})}
  await w.terminate();st('Done. '+n+' screenshot'+(n>1?'s':'')+' analysed.');
  lastConf=res.reduce((a,r)=>a+r.conf,0)/n;
  const full=n>1?res.map((r,i)=>'--- Screenshot '+(i+1)+' ---\n'+r.text).join('\n\n'):res[0].text;
  $('#st').value=full;$('#stwrap').style.display='block';shotReport(full,lastConf)}
 catch(e){st('Could not read the images. Check your internet connection, or type the text in the box.');$('#stwrap').style.display='block'}};
$('#sa').onclick=()=>shotReport($('#st').value,lastConf);
$('#af').oninput=drawAlerts;
