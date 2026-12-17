const q=s=>document.querySelector(s),on=(s,f)=>q(s).onclick=f;
const letters={M:'M0 78V2L49 69L98 2V78',U:'M0 2V52Q0 76 25 76H73Q98 76 98 52V2',Z:'M0 3H98L0 76H98',A:'M0 78L49 2L98 78M18 53H80',F:'M0 78V3H98M0 40H84',R:'M0 78V3H74Q98 3 98 22Q98 41 74 41H0M58 41L98 78',L:'M0 2V76H98',I:'M0 2L0.01 78',K:'M0 2V78M0 40H30L94 2M30 40L98 78',H:'M0 2V78M98 2V78M0 40H98',N:'M0 78V2L98 76V2'};
['MUZAFAR','ALI KHAN'].forEach((word,i)=>{let x=i?23:5;for(const l of word){if(l===' '){x+=47;continue}const el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('d',letters[l]);el.setAttribute('transform','translate('+x+' '+(i*100+2)+')');q('h1 svg').append(el);x+=l==='I'?31:112}})
const nav=q('nav'),sections=[...document.querySelectorAll('section')];
nav.innerHTML=sections.map(s=>'<a href="#'+s.id+'">'+(s.id==='data'?'Data & IT':s.id==='credentials'?'Education':s.id)+'</a>').join('');
function menu(b){nav.classList.toggle('open',b);q('#menu').setAttribute('aria-expanded',b);q('#menu').textContent=b?'Close':'Menu'}
on('#menu',()=>menu(!nav.classList.contains('open')));nav.onclick=()=>menu(false);on('.logo',()=>menu(false));document.onkeydown=e=>{if(e.key==='Escape')menu(false)};
onscroll=()=>{let active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.42).pop();for(const a of nav.children)a.classList.toggle('active',a.hash==='#'+active?.id)};
function clock(){q('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Dubai'})}clock();setInterval(clock,1000);
on('.round',()=>q('.round').textContent=document.documentElement.classList.toggle('day')?'☀':'☾');
function list(id,rows){q(id).innerHTML=rows.map(([date,title,body],i)=>'<details '+(!i?'open':'')+'><summary><small>'+date+'</small><span>'+title+'</span></summary><p>'+body+'</p></details>').join('')}
list('#jobs',[
['Mar 2024 – Present','Al Marwan Real Estate Developments','Digital Marketing Specialist · Sharjah, UAE. I manage budgets and paid campaigns for District 11 and HAWA Residence. I also managed paid media for the January 2026 launch of Reywan. I coordinate connected TV advertising on Samsung and LG with agencies.'],
['Jan 2020 – Feb 2024','Tilal Properties','Digital Marketing Specialist · Sharjah, UAE. I completed my work on the Tilal City project in February 2024. I managed campaigns for plots and villas, maintained project microsites and reviewed monthly results with sales.'],
['Dec 2017 – Nov 2019','Gulf Hospitality Trading Co.','Digital Marketing & SEO Specialist · Kuwait. I managed about KWD 250 in daily spend across Google and social campaigns for Kuwait Food Concepts. The work covered five brands and 18 restaurants in the UAE, Qatar, Oman, Bahrain and Saudi Arabia.'],
['Oct 2013 – Jan 2017','ICS Technology Services','SEO Specialist · Hyderabad, India. I built WordPress, Drupal and Magento sites and used search rankings and traffic reports to guide technical SEO work.']]);
list('#skills',[
['Google Ads','Search and acquisition','I review search terms, bids and competitor ads across Search, Demand Gen and Performance Max. For example, I use phrase-match exclusions for software developer jobs when advertising real estate.'],
['Meta · TikTok','Paid social','I manage Facebook, Instagram and TikTok campaigns for lead generation and awareness. I also run LinkedIn and X lead campaigns and Snapchat awareness ads.'],
['Meta CAPI','Lead, offline and web conversions','I set up lead tracking to send CRM status updates to Meta, offline tracking to report conversions that happen away from the website, and web tracking to send website events alongside Meta Pixel.'],
['GTM · Meta Pixel','Campaign tracking','I use UTM tags to identify campaign traffic and Google Tag Manager to check that conversion tags fire after successful form submissions.'],
['CRM · WhatsApp','WhatsApp retargeting','I run WhatsApp retargeting campaigns to re-engage people who previously enquired about a property. I group leads by CRM status and tailor follow-up messages to their stage in the sales process. I also use SMS and email for lead nurturing.'],
['Systems','IT support','I help staff resolve computer, printer and network issues. I also support Sophos firewalls and VPN access, Yeastar phone systems and the Voxtron call centre.'],
['Search Console','Technical SEO','I check schema markup, redirects, XML sitemaps and indexing. I use Semrush and Google Search Console to identify search opportunities.']]);
const slides=[['D18','District 11 · At dusk'],['D159','District 11 · Reception'],['C103','HAWA Residence · Exterior'],['C23','HAWA Residence · Interior'],['D74','District 11 · Walkways'],['C135','HAWA Residence · Street view'],['D165','District 11 · Entrance']];
let pos=0,timer,x,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function reset(){clearInterval(timer);q('#play').textContent=playing?'Pause':'Play';if(playing)timer=setInterval(()=>move(1),6500)}
function move(d){pos=(pos+d+slides.length)%slides.length;const [src,name]=slides[pos],im=new Image();im.src=src+'.jpg';im.alt=name;q('.stage img').replaceWith(im);q('.stage strong').textContent=name;reset()}
on('#prev',()=>move(-1));on('#next',()=>move(1));on('#play',()=>{playing=!playing;reset()});reset();
q('.stage').ontouchstart=e=>x=e.touches[0].clientX;q('.stage').ontouchend=e=>{const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>50)move(Math.sign(d))};
let ctx,beat,count=0;
on('.sound',async()=>{if(ctx){clearInterval(beat);ctx.close();ctx=null}else{ctx=new AudioContext();await ctx.resume();function tone(){let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=[146.83,220,293.66,369.99,246.94,220,164.81,293.66][count++%8];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+4);o.connect(g).connect(ctx.destination);o.start();o.stop(t+4)}tone();beat=setInterval(tone,900)}q('.sound').innerHTML='<b>♫</b> Music '+(ctx?'on':'off');q('.sound').setAttribute('aria-pressed',!!ctx)})
