'use client';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, AtSign, BriefcaseBusiness, Check, ChevronDown, Code2, Download, ExternalLink, Globe2, Mail, MapPin, Menu, Network, Phone, RadioTower, Send, ShieldCheck, Sparkles, Terminal, X, Building2, Users, GraduationCap, Sun, Moon, Megaphone, Wrench } from 'lucide-react';

const proofs=[['4→15','','apprenants entre la 1re et la 3e promotion de la formation digitale'],['12','','personnes encadrées au centre de Bertoua'],['25',' ans','responsable de centre, après 15 mois chez KTC'],['7','e','rang national au DQP, 2e de promotion']];
const flagship=[
  {k:'MAINTENANCE · VIDÉOSURVEILLANCE',t:'Offre de maintenance informatique',s:'VALIDÉE PAR KTC · EN COURS DE DÉPLOIEMENT',d:'Offre que j’ai conçue, rédigée et soumise à la direction : maintenance préventive du parc (dépoussiérage, antivirus, réseau, rapport écrit) et installation de vidéosurveillance IP/NVR. Contrats ponctuels, mensuels ou trimestriels. Zones visées : Yaoundé, Douala, Bertoua, Abidjan.'},
  {k:'RÉSEAU',t:'Migration Camtel vers Starlink',s:'KTC-CENTER BERTOUA',d:'Changement de connexion, reconfiguration complète des adresses IP et remise en service du NVR.'},
  {k:'FORMATION',t:'Lancement de la formation digitale',s:'4 APPRENANTS → 15',d:'4 apprenants à la première promotion, 15 à la troisième. Au programme : bureautique, maintenance réseaux, infographie et initiation à l’IA.'},
  {k:'STRATÉGIE',t:'KTC Campus International',s:'PROJET SOUMIS',d:'Campus intégré sur plusieurs villes, avec le programme Sprach-WG (colocation linguistique immersive). Conçu et soumis en tant que responsable du centre.'}
];
const projects = [
  { n:'01', type:'E-COMMERCE · NEXT.JS', title:'Roma Market', desc:'Boutique en ligne mode & automobile. Catalogue de produits, sélection et commande par WhatsApp.', stack:'Next.js · Vercel', url:'https://roma-market-sepia.vercel.app', tag:'Version de démonstration' },
  { n:'02', type:'ANNUAIRE · MAQUETTE', title:'TIORISTE', desc:'Annuaire de restaurants et de prestataires événementiels pour le Cameroun. Maquette web réalisée (version 9), en cours de présentation.', stack:'Web · Maquette', tag:'En développement' },
  { n:'03', type:'COMMUNICATION · KTC-CENTER', title:'Stratégie digitale KTC', desc:'Audit des pages TikTok et Facebook, calendrier éditorial, concept de témoignages « Ils sont passés par KTC », messages des 10 ans du centre (2016–2026).', stack:'TikTok · Facebook · Canva', tag:'Projet interne' },
  { n:'04', type:'IMPACT SOCIAL · PROTOTYPE', title:'CARE N HOPE', desc:'Prototype de présence digitale pour une association humanitaire basée à Yaoundé.', stack:'Web · Cloudflare Workers', url:'https://wild-rice-eb8a.leonellgael.workers.dev', tag:'Prototype' },
  { n:'05', type:'REFONTE WEB · PROPOSITION', title:'DEMTOU Humanitaire', desc:'Proposition indépendante de refonte pour clarifier la présentation des actions et renforcer la présence en ligne.', stack:'Web · Cloudflare Workers', url:'https://spring-cherry-1b3a.leonellgael.workers.dev', tag:'Non officiel' }
];
const services=[['Maintenance informatique','Préventive et corrective, avec rapport d’intervention.'],['Vidéosurveillance IP/NVR','Câblage, installation, paramétrage et suivi.'],['Réseaux & Wi-Fi','Routeurs, switchs, MikroTik, Starlink.'],['Sites web','Vitrines et boutiques en ligne avec Next.js.']];
const stackLevels:[string,string[]][]=[
  ['PRATIQUÉ EN POSTE',['TCP/IP','DHCP · DNS','Routeurs · switchs','MikroTik','Starlink','Wi-Fi','Caméras IP · NVR','Windows 10/11/Server','Office 365']],
  ['ÉPROUVÉ EN LABORATOIRE',['VMware','RAID 1']],
  ['NOTIONS & APPRENTISSAGE',['Linux (bases)','Active Directory','Pare-feu · VPN','Cisco CCNA (parcours)']],
  ['CRÉATION & WEB',['Canva','Photoshop','CapCut','VideoMaster','Gamma','WhatsApp Business','Next.js','Vercel','Cloudflare Workers']]
];
const capabilities = [
  {icon:Network,title:'Réseaux & infrastructure',desc:'TCP/IP, LAN, Wi-Fi, DHCP, DNS, routeurs, switchs, MikroTik, Starlink et câblage structuré.'},
  {icon:RadioTower,title:'Vidéosurveillance IP',desc:'Installation et paramétrage de caméras IP/NVR, câblage coaxial, configuration et maintenance.'},
  {icon:Wrench,title:'Maintenance informatique',desc:'Dépannage matériel et logiciel, maintenance préventive et corrective, rapports d’intervention, RAID 1.'},
  {icon:ShieldCheck,title:'Systèmes & sécurité',desc:'Windows 10/11/Server, bases Linux, VMware en laboratoire, antivirus. Active Directory, pare-feu et VPN en cours d’apprentissage.'},
  {icon:Code2,title:'Création web',desc:'Sites vitrines et boutiques en ligne avec Next.js, déployés sur Vercel et Cloudflare Workers.'},
  {icon:BriefcaseBusiness,title:'Pilotage opérationnel',desc:'Équipe de 12 personnes, budgets d’activités, propositions commerciales, reporting.'},
  {icon:GraduationCap,title:'Formation & pédagogie',desc:'Bureautique, réseaux, infographie, initiation à l’IA, pour tous niveaux.'},
  {icon:Megaphone,title:'Communication & contenu',desc:'Community management, montage vidéo, design Canva et Photoshop, calendrier éditorial, marketing de terrain.'}
];
function ProjectRow({p}:{p:any}){
  const Tag:any=p.url?'a':'div';
  return <Tag className="project-row" {...(p.url?{href:p.url,target:'_blank',rel:'noreferrer'}:{})}><div className="project-num">{p.n}</div><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><span className="project-stack">{p.stack}</span></div><div className="project-tag">{p.tag}</div>{p.url?<div className="project-arrow"><ArrowUpRight size={21}/></div>:<div/>}</Tag>
}
function NetworkVisual(){
  return <div className="motion-visual network-visual" aria-label="Schéma animé illustrant une architecture réseau">
    <div className="visual-topline"><span>TOPOLOGIE / LAN</span><span className="visual-live"><i/> FLUX SIMULÉ</span></div>
    <svg viewBox="0 0 520 230" role="img" aria-hidden="true">
      <defs><linearGradient id="netLine" x1="0" x2="1"><stop stopColor="#8e8061" stopOpacity=".15"/><stop offset=".5" stopColor="#d7c6a0"/><stop offset="1" stopColor="#8e8061" stopOpacity=".15"/></linearGradient></defs>
      <path className="net-link" d="M260 42 L260 91 M260 91 L100 150 M260 91 L205 150 M260 91 L365 150 M260 91 L445 150"/>
      <path className="net-pulse" d="M260 42 L260 91 L100 150 M260 91 L205 150 M260 91 L365 150 M260 91 L445 150"/>
      <g className="net-node core"><rect x="215" y="15" width="90" height="42" rx="7"/><text x="260" y="40" textAnchor="middle">ROUTEUR</text></g>
      <g className="net-node switch"><rect x="215" y="77" width="90" height="32" rx="6"/><text x="260" y="97" textAnchor="middle">SWITCH</text></g>
      {[[100,'LAN'],[205,'WIFI'],[365,'NVR'],[445,'SERVEUR']].map(([x,label])=><g className="net-node endpoint" key={label}><circle cx={x} cy="150" r="17"/><text x={x} y="184" textAnchor="middle">{label}</text></g>)}
      <circle className="net-packet packet-a" cx="260" cy="91" r="3.5"/><circle className="net-packet packet-b" cx="100" cy="150" r="3.5"/>
    </svg>
    <div className="visual-foot"><span><i className="legend-dot"/> ÉQUIPEMENTS</span><span><i className="legend-line"/> LIAISONS</span><span>TCP/IP · LAN · WI-FI</span></div>
  </div>
}
function MaintenanceVisual(){
  return <div className="motion-visual maintenance-visual" aria-label="Checklist de maintenance préventive">
    <div className="visual-topline"><span>MAINTENANCE PRÉVENTIVE</span><span className="console-code">CHECKLIST</span></div>
    <ul className="checklist">{['Dépoussiérage du matériel','Contrôle de l’antivirus','Vérification du réseau','Rapport d’intervention écrit'].map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul>
    <p className="visual-disclaimer">ÉTAPES DE L’OFFRE DE MAINTENANCE KTC-CENTER</p>
  </div>
}
function OperationsVisual(){
  return <div className="motion-visual operations-visual" aria-label="Chronologie animée de pilotage opérationnel">
    <div className="visual-topline"><span>WORKFLOW / DELIVERY</span><span>01 — 04</span></div>
    <div className="ops-track">{[['01','Cadrage','Comprendre le besoin'],['02','Planification','Ressources & priorités'],['03','Exécution','Coordination terrain'],['04','Évaluation','Suivi & bilan']].map(([n,title,desc],i)=><div className="ops-step" key={n} style={{'--step':i} as CSSProperties}><span className="ops-number">{n}</span><div className="ops-node"><i/></div><b>{title}</b><small>{desc}</small></div>)}</div>
    <div className="ops-bottom"><span>DE L’INTENTION AU RÉSULTAT</span><span className="ops-progress"><i/></span></div>
  </div>
}
function CreativeVisual(){
  return <div className="motion-visual creative-visual" aria-label="Chaîne de création et de communication digitale">
    <div className="visual-topline"><span>CREATIVE FLOW / DIGITAL</span><span>PROCESS 04</span></div>
    <div className="creative-canvas"><div className="creative-orbit orbit-one"/><div className="creative-orbit orbit-two"/><div className="creative-core"><span>IDEA</span><Sparkles size={22}/></div>
      {[["01","STRATÉGIE","Cible & message"],["02","CONCEPTION","Contenu & support"],["03","DIFFUSION","Canaux adaptés"],["04","RETOUR","Mesure & ajustement"]].map(([n,t,d],i)=><div className={'creative-node creative-node-'+i} key={n}><b>{n}</b><strong>{t}</strong><small>{d}</small></div>)}
    </div><div className="visual-foot"><span>COMMUNICATION</span><span>·</span><span>CRÉATION</span><span>·</span><span>AMÉLIORATION</span></div>
  </div>
}

function Counter({v}:{v:string}){
  const m=v.match(/^(\d+→)?(\d+)$/); const target=m?parseInt(m[2]):0; const from=m&&m[1]?parseInt(m[1]):0; const pre=m&&m[1]?m[1]:'';
  const [n,setN]=useState(target); const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    if(!m||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el=ref.current!; let raf=0; setN(from);
    const io=new IntersectionObserver(([e])=>{ if(!e.isIntersecting) return; io.disconnect(); const t0=performance.now();
      const step=(t:number)=>{const k=Math.min(1,(t-t0)/1300); setN(Math.round(from+(target-from)*(1-Math.pow(1-k,3)))); if(k<1) raf=requestAnimationFrame(step)}; raf=requestAnimationFrame(step)},{threshold:.6});
    io.observe(el); return ()=>{io.disconnect();cancelAnimationFrame(raf)};
  },[]);
  return <span ref={ref}>{pre}{n}</span>;
}
type NNode={x:number;y:number;bx:number;by:number;r:number;l:number;ph:number;rank:number};
function NetBackground(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const c=ref.current!; const ctx=c.getContext('2d'); if(!ctx) return;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w=0,h=0,raf=0,pp=0,frame=0,col='#d7c6a0',docH=1; let nodes:NNode[]=[]; let links:[number,number][]=[]; let packets:{a:number;b:number;k:number;s:number}[]=[];
    const build=()=>{
      const dpr=Math.min(window.devicePixelRatio||1,2); w=c.clientWidth; h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
      docH=Math.max(1,document.documentElement.scrollHeight-h); nodes=[]; links=[]; packets=[];
      const mob=w<700; const nc=mob?1:2, nd=mob?3:6, nl=mob?10:26;
      const add=(x:number,y:number,r:number,l:number,rank:number)=>{nodes.push({x,y,bx:x,by:y,r,l,ph:Math.random()*6.28,rank});return nodes.length-1};
      const cores=Array.from({length:nc},(_,i)=>add(w*(i+1)/(nc+1),h*.13,4.5,0,0));
      const dist=Array.from({length:nd},(_,i)=>add(w*(i+.5)/nd,h*.4,3.2,1,.15+i/nd*.3));
      const leaves=Array.from({length:nl},(_,i)=>add(w*(i+.5)/nl+(Math.random()-.5)*18,h*(.62+Math.random()*.26),2.2,2,.3+i/nl*.7));
      cores.forEach(a=>dist.forEach(b=>links.push([a,b]))); if(nc>1) links.push([cores[0],cores[1]]);
      leaves.forEach((l,i)=>{const di=Math.min(nd-1,Math.floor(i/nl*nd)); links.push([dist[di],l]); if(i%4===0) links.push([dist[(di+1)%nd],l]);});
    };
    const draw=(t:number)=>{
      if(frame++%40===0){const v=getComputedStyle(c).getPropertyValue('--cyan').trim(); if(v) col=v;}
      const p=reduce?1:Math.min(1,window.scrollY/docH); pp+=(p-pp)*.06; const vis=.2+.8*pp;
      ctx.clearRect(0,0,w,h);
      for(const n of nodes){n.x=n.bx+Math.sin(t*.0004+n.ph)*6; n.y=n.by+Math.cos(t*.0003+n.ph)*6;}
      const on=(n:NNode)=>n.rank<=vis;
      ctx.strokeStyle=col; ctx.lineWidth=1;
      for(const [a,b] of links){const A=nodes[a],B=nodes[b]; if(!on(A)||!on(B)) continue; ctx.globalAlpha=.16; ctx.beginPath(); ctx.moveTo(A.x,A.y); ctx.lineTo(B.x,B.y); ctx.stroke();}
      ctx.fillStyle=col;
      for(const n of nodes){ if(!on(n)) continue; const pulse=reduce?0:Math.sin(t*.0015+n.ph)*.5+.5; ctx.globalAlpha=.3+pulse*.25; ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,6.283); ctx.fill(); if(n.l<2){ctx.globalAlpha=.12; ctx.beginPath(); ctx.arc(n.x,n.y,n.r+5+pulse*3,0,6.283); ctx.stroke();}}
      if(!reduce){
        if(packets.length<16&&Math.random()<.06){const act=links.filter(([a,b])=>on(nodes[a])&&on(nodes[b])); if(act.length){const [a,b]=act[Math.floor(Math.random()*act.length)]; packets.push(Math.random()<.5?{a,b,k:0,s:.006+Math.random()*.008}:{a:b,b:a,k:0,s:.006+Math.random()*.008});}}
        packets=packets.filter(q=>q.k<1);
        for(const q of packets){q.k+=q.s; const A=nodes[q.a],B=nodes[q.b]; ctx.globalAlpha=.85; ctx.beginPath(); ctx.arc(A.x+(B.x-A.x)*q.k,A.y+(B.y-A.y)*q.k,2,0,6.283); ctx.fill();}
      }
      ctx.globalAlpha=1;
    };
    const loop=(t:number)=>{ if(!document.hidden) draw(t); raf=requestAnimationFrame(loop); };
    const start=()=>{cancelAnimationFrame(raf); build(); if(reduce) draw(0); else raf=requestAnimationFrame(loop);};
    start(); let rt=0; const onResize=()=>{clearTimeout(rt); rt=window.setTimeout(start,200)}; window.addEventListener('resize',onResize);
    return ()=>{cancelAnimationFrame(raf); window.removeEventListener('resize',onResize); clearTimeout(rt)};
  },[]);
  return <canvas ref={ref} className="net-bg" aria-hidden="true"/>;
}

export default function Home() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const [theme,setTheme] = useState<'dark'|'light'>('dark');
  useEffect(()=>{ const saved=window.localStorage.getItem('portfolio-theme'); if(saved==='light'||saved==='dark') setTheme(saved); const onScroll=()=>setScrolled(window.scrollY>24); window.addEventListener('scroll',onScroll); return ()=>window.removeEventListener('scroll',onScroll); },[]);
  useEffect(()=>{
    const tl=document.querySelector<HTMLElement>('.timeline-list');
    const f=()=>{ if(!tl) return; const r=tl.getBoundingClientRect(); tl.style.setProperty('--tl',String(Math.max(0,Math.min(1,(window.innerHeight*.65-r.top)/r.height)))); };
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ tl?.style.setProperty('--tl','1'); return; }
    f(); window.addEventListener('scroll',f,{passive:true}); window.addEventListener('resize',f);
    const sel='.section-heading,.display-copy,.about-text,.expertise-intro,.expertise-feature,.capability,.flagship,.timeline-item,.field-photo,.project-row,.services-grid>div,.credential-grid>div,.contact-content h2';
    const els=Array.from(document.querySelectorAll<HTMLElement>(sel));
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('rv-in'); io.unobserve(e.target); } }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(el=>{ const i=Array.from(el.parentElement!.children).indexOf(el); el.style.setProperty('--rd',Math.min(i,6)*70+'ms'); el.classList.add('rv'); io.observe(el); });
    return ()=>{ window.removeEventListener('scroll',f); window.removeEventListener('resize',f); io.disconnect(); };
  },[]);
  const toggleTheme=()=>setTheme(current=>{const next=current==='dark'?'light':'dark'; window.localStorage.setItem('portfolio-theme',next); return next;});
  const close=()=>setMenuOpen(false);
  return <main data-theme={theme}>
    <NetBackground/><div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grid-overlay"/>
    <header className={`nav ${scrolled?'nav-solid':''}`}>
      <a className="brand" href="#home" onClick={close}><span className="brand-mark">FO<span>.</span></span><span className="brand-name">OLK<span> / PORTFOLIO</span></span></a>
      <div className="nav-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label={theme==='dark'?'Activer le thème clair':'Activer le thème sombre'} title={theme==='dark'?'Mode clair':'Mode sombre'}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}<span>{theme==='dark'?'CLAIR':'SOMBRE'}</span></button><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen?<X/>:<Menu/>}</button></div>
      <nav className={menuOpen?'nav-links open':'nav-links'}><a href="#profil" onClick={close}>Profil</a><a href="#realisations" onClick={close}>Réalisations</a><a href="#expertises" onClick={close}>Expertises</a><a href="#parcours" onClick={close}>Parcours</a><a href="#terrain" onClick={close}>Terrain</a><a href="#projets" onClick={close}>Projets</a><a className="nav-contact" href="#contact" onClick={close}>Me contacter <ArrowUpRight size={15}/></a></nav>
    </header>

    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="live-dot"/> RESPONSABLE DE CENTRE · KTC-CENTER BERTOUA <span className="eyebrow-line"/></div>
        <p className="hero-kicker">TECHNOLOGIE · INFRASTRUCTURE · IMPACT</p>
        <h1>EMMANUEL FRANK<br/><span>OLOKOMBAGNE</span><i className="name-cursor"/></h1>
        <div className="hero-role"><span className="role-line"/> Réseaux & systèmes <b>·</b> Management opérationnel <b>·</b> Création digitale</div>
        <p className="hero-intro">Technicien réseaux devenu responsable de centre à 25 ans. J’encadre 12 personnes, j’installe des réseaux et de la vidéosurveillance, et je monte des projets de A à Z.</p>
        <div className="hero-actions"><a className="btn btn-primary" href="#contact">Parlons de votre projet <ArrowUpRight size={17}/></a><a className="btn btn-ghost" href="/CV_Olokombagne_Emmanuel.pdf" download>Télécharger mon CV <Download size={16}/></a></div>
        <div className="hero-meta"><span><MapPin size={14}/> YAOUNDÉ · DOUALA · DÉPLACEMENTS POSSIBLES</span><span className="meta-sep"/><span><Globe2 size={14}/> DISPONIBILITÉ IMMÉDIATE</span></div>
      </div>
      <div className="hero-visual">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
        <div className="portrait-frame"><Image src="/images/portrait-executive.jpg" alt="Portrait professionnel d’Emmanuel Frank Olokombagne" fill priority sizes="(max-width: 800px) 75vw, 430px"/></div>
        <div className="portrait-scan"/><div className="visual-corner corner-tl"/><div className="visual-corner corner-br"/>
        <div className="float-card card-top"><span className="mini-icon"><Network size={15}/></span><span><b>INFRASTRUCTURE</b><small>Réseaux & systèmes</small></span><span className="signal-bars"><i/><i/><i/><i/></span></div>
        <div className="float-card card-bottom"><span className="status-check"><Check size={15}/></span><span><b>DQP · 7e NATIONAL</b><small>Maintenance des réseaux, 2023</small></span></div>
        <div className="visual-index">FIG. 01 <span>— PROFILE / 2026</span></div>
      </div>
      <a className="scroll-cue" href="#profil"><span>FAIRE DÉFILER</span><ChevronDown size={15}/></a>
    </section>

    <section className="proof-strip"><div className="proof-inner">{proofs.map(([a,b,c])=><div key={c}><strong><Counter v={a}/><small>{b}</small></strong><span>{c}</span></div>)}</div></section>

    <section className="section section-wrap" id="profil"><div className="section-heading"><span className="section-no">01 / PROFIL</span><span className="section-rule"/><span className="section-aside">UNE APPROCHE TRANSVERSALE</span></div>
      <div className="about-grid"><div><p className="display-copy">La technique ne vaut que par <span>ce qu’elle permet de construire.</span></p><div className="about-underline"/></div><div className="about-text"><p>Je suis technicien réseaux et systèmes : DQP Maintenance des réseaux en 2023, après une pratique de l’informatique autodidacte depuis l’adolescence. Je suis entré chez KTC-Center en décembre 2024 et je dirige le centre de Bertoua depuis mars 2026.</p><p>Mon travail mélange trois choses : la technique (réseaux, vidéosurveillance, maintenance), la formation et la gestion d’un centre. Je réalise aussi des sites web. Je cherche un poste technique ou de formation où je peux monter des projets.</p><div className="about-signature">EMMANUEL FRANK OLOKOMBAGNE <span>— PROFIL PROFESSIONNEL</span></div></div></div>
    </section>

    <section className="section section-wrap" id="realisations"><div className="section-heading"><span className="section-no">02 / RÉALISATIONS</span><span className="section-rule"/><span className="section-aside">CE QUI A ÉTÉ FAIT</span></div><div className="flagship-grid">{flagship.map(f=><article className="flagship" key={f.t}><span className="flagship-k">{f.k}</span><h3>{f.t}</h3><b>{f.s}</b><p>{f.d}</p></article>)}</div></section>

    <section className="section section-wrap" id="expertises"><div className="section-heading"><span className="section-no">03 / EXPERTISES</span><span className="section-rule"/><span className="section-aside">COMPÉTENCES EN ACTION</span></div><div className="expertise-intro"><h2>Des compétences<br/><span>qui se croisent.</span></h2><p>Un profil hybride, à l’intersection de l’exploitation IT, de la transmission et de la réalisation digitale.</p></div>
      <div className="expertise-showcase">
        <article className="expertise-feature"><div className="feature-copy"><span className="feature-index">01 / INFRASTRUCTURE</span><h3>Réseaux<br/><em>& systèmes.</em></h3><p>Visualiser la circulation de l’information : du routeur aux équipements, des liaisons aux services connectés.</p><div className="feature-tags"><span>TCP/IP</span><span>LAN / WI-FI</span><span>ROUTEURS · SWITCHS</span></div></div><NetworkVisual/></article>
        <article className="expertise-feature"><div className="feature-copy"><span className="feature-index">02 / MAINTENANCE</span><h3>Diagnostiquer.<br/><em>Fiabiliser.</em></h3><p>Le principe de mon offre de maintenance : contrôler avant la panne, et laisser un rapport écrit au client.</p><div className="feature-tags"><span>DIAGNOSTIC</span><span>NVR / IP</span><span>SUPPORT</span></div></div><MaintenanceVisual/></article>
        <article className="expertise-feature"><div className="feature-copy"><span className="feature-index">03 / MANAGEMENT</span><h3>Organiser.<br/><em>Faire avancer.</em></h3><p>Un déroulé opérationnel clair : cadrer le besoin, planifier les moyens, coordonner l’exécution et évaluer.</p><div className="feature-tags"><span>COORDINATION</span><span>PLANIFICATION</span><span>REPORTING</span></div></div><OperationsVisual/></article>
        <article className="expertise-feature"><div className="feature-copy"><span className="feature-index">04 / COMMUNICATION</span><h3>Donner forme<br/><em>aux idées.</em></h3><p>Relier stratégie, conception, diffusion et retour pour transformer une idée en communication utile.</p><div className="feature-tags"><span>FORMATION</span><span>CONTENU</span><span>CRÉATION DIGITALE</span></div></div><CreativeVisual/></article>
      </div>
      <div className="capability-heading"><span>DOMAINES DE COMPÉTENCE</span><i/> <small>VUE D’ENSEMBLE</small></div>
      <div className="capability-grid">{capabilities.map((c,i)=>{const Icon=c.icon;return <article className="capability" key={c.title}><div className="cap-top"><span>0{i+1}</span><Icon size={20}/></div><h3>{c.title}</h3><p>{c.desc}</p><div className="cap-bottom"><span>DOMAIN / 0{i+1}</span><ArrowUpRight size={15}/></div></article>})}</div>
    </section>

    <section className="section timeline-section" id="parcours"><div className="section-wrap"><div className="section-heading"><span className="section-no">04 / PARCOURS</span><span className="section-rule"/><span className="section-aside">EXPÉRIENCE & FORMATION</span></div><div className="timeline-grid"><div><h2>Construire.<br/><span>Transmettre.</span><br/>Faire évoluer.</h2><p className="timeline-lead">Une progression fondée sur la polyvalence, l’apprentissage continu et la prise de responsabilités.</p></div><div className="timeline-list"><article className="timeline-item current"><div className="timeline-date">MARS 2026 — AUJOURD’HUI <span>POSTE ACTUEL</span></div><h3>Responsable du centre</h3><p className="timeline-place">KTC-Center Bertoua · Centre agréé MINEFOP</p><ul><li>Direction opérationnelle d’une équipe de 12 personnes.</li><li>Conception et soumission du projet KTC Campus International.</li><li>Migration réseau Camtel vers Starlink, reconfiguration IP et NVR.</li><li>Marketing de terrain, séminaires et gestion de budgets d’activités.</li></ul></article><article className="timeline-item"><div className="timeline-date">DÉC. 2024 — MARS 2026</div><h3>Technicien Réseaux & Systèmes / Formateur</h3><p className="timeline-place">KTC-Center Bertoua · Centre agréé MINEFOP</p><ul><li>Installation et maintenance de réseaux, routeurs, switchs et Wi-Fi.</li><li>Installation de vidéosurveillance IP/NVR et maintenance informatique.</li><li>Lancement de la formation digitale : de 4 apprenants à la première promotion à 15 à la troisième.</li><li>Enseignement : bureautique, maintenance réseaux, infographie et initiation IA.</li></ul></article><article className="timeline-item"><div className="timeline-date">2023</div><h3>DQP — Maintenance des réseaux informatiques</h3><p className="timeline-place">MINEFOP · Cameroun</p><p className="timeline-desc">Moyenne annuelle : 15/20 · 7ᵉ rang national.</p></article><article className="timeline-item"><div className="timeline-date">CERTIFICATIONS</div><h3>Formations complémentaires</h3><p className="timeline-place">Cisco Networking Academy · Réseau & cybersécurité</p><p className="timeline-desc">Parcours d’apprentissage et de renforcement des compétences techniques.</p></article></div></div></div></section>

    <section className="section section-wrap field-section" id="terrain">
      <div className="section-heading"><span className="section-no">05 / SUR LE TERRAIN</span><span className="section-rule"/><span className="section-aside">DES PREUVES, PAS DES PROMESSES</span></div>
      <div className="field-intro"><div><p className="eyebrow-static">TECHNOLOGIE · TRANSMISSION · OPÉRATIONS</p><h2>La compétence<br/><span>en situation réelle.</span></h2></div><p>Des moments de travail, d’installation, de formation et de représentation professionnelle. Ces images documentent les contextes dans lesquels je mobilise mes compétences.</p></div>
      <div className="field-gallery">
        <figure className="field-photo field-photo-large"><Image src="/images/network-equipment.jpg" alt="Équipement réseau lors d'une intervention" fill sizes="(max-width:700px) 100vw, 48vw"/><figcaption><b>01 / INFRASTRUCTURE</b><span>Équipements & connectivité</span></figcaption></figure>
        <figure className="field-photo"><Image src="/images/training-classroom.jpg" alt="Animation d'une séance de formation" fill sizes="(max-width:700px) 100vw, 24vw"/><figcaption><b>02 / TRANSMISSION</b><span>Formation & pédagogie</span></figcaption></figure>
        <figure className="field-photo"><Image src="/images/field-installation.jpg" alt="Intervention technique sur site" fill sizes="(max-width:700px) 100vw, 24vw"/><figcaption><b>03 / TERRAIN</b><span>Installation & maintenance</span></figcaption></figure>
        <figure className="field-photo"><Image src="/images/presentation.jpg" alt="Présentation et prise de parole" fill sizes="(max-width:700px) 100vw, 24vw"/><figcaption><b>04 / COMMUNICATION</b><span>Présentation & engagement</span></figcaption></figure>
        <figure className="field-photo"><Image src="/images/portrait-workspace.jpg" alt="Environnement de travail professionnel" fill sizes="(max-width:700px) 100vw, 24vw"/><figcaption><b>05 / MANAGEMENT</b><span>Organisation & coordination</span></figcaption></figure>
      </div><div className="field-strip"><figure className="field-photo"><Image src="/images/team-event.jpg" alt="L’équipe réunie lors d’un moment collectif" fill sizes="(max-width:700px) 100vw, 33vw"/><figcaption><b>06 / ÉQUIPE</b><span>Vie du centre</span></figcaption></figure><figure className="field-photo"><Image src="/images/training-group.jpg" alt="Groupe réuni autour d’un ordinateur lors d’une séance" fill sizes="(max-width:700px) 100vw, 33vw"/><figcaption><b>07 / SÉANCE</b><span>Travail en groupe</span></figcaption></figure><figure className="field-photo"><Image src="/images/network-rack.jpg" alt="Antenne Starlink installée sur un toit" fill sizes="(max-width:700px) 100vw, 33vw"/><figcaption><b>08 / CONNECTIVITÉ</b><span>Antenne Starlink</span></figcaption></figure></div>
    </section>

    <section className="section section-wrap" id="projets"><div className="section-heading"><span className="section-no">06 / PROJETS</span><span className="section-rule"/><span className="section-aside">DU CONCEPT AU DÉPLOIEMENT</span></div><div className="projects-header"><h2>Le travail<br/><span>parle.</span></h2><p>Des sites montés par mes soins et des projets menés pour KTC-Center. Chaque carte dit s’il s’agit d’un produit en ligne, d’une maquette ou d’une proposition.</p></div><div className="project-list">{projects.map(p=><ProjectRow p={p} key={p.n}/>)}</div><div className="project-note"><Terminal size={16}/> Les prototypes et propositions sont présentés comme tels ; ils ne sont pas revendiqués comme des déploiements clients officiels.</div><div className="services-block"><div className="capability-heading"><span>SERVICES INDÉPENDANTS</span><i/> <small>BOAK COMPUTER</small></div><div className="services-grid">{services.map(x=><div key={x[0]}><b>{x[0]}</b><p>{x[1]}</p></div>)}</div></div></section>

    <section className="section credentials"><div className="section-wrap"><div className="section-heading"><span className="section-no">07 / OUTILS & NIVEAUX</span><span className="section-rule"/><span className="section-aside">OUTILS · LANGUES · MÉTHODE</span></div><div className="credential-grid"><div><h3>Outils & niveaux de pratique</h3>{stackLevels.map(([t,items])=><div className="level-block" key={t}><h4>{t}</h4><div className="chip-list">{items.map(x=><span key={x}>{x}</span>)}</div></div>)}</div><div><h3>Langues</h3><div className="language-list"><div><span>Français</span><b>Courant</b></div><div><span>Anglais</span><b>Fonctionnel</b></div><div><span>Allemand</span><b>Notions</b></div><div><span>Espagnol</span><b>Scolaire</b></div></div></div></div></div></section>

    <section className="contact-section" id="contact"><div className="contact-glow"/><div className="section-wrap contact-content"><div className="section-heading"><span className="section-no">08 / CONTACT</span><span className="section-rule"/><span className="section-aside">OUVERT AUX OPPORTUNITÉS</span></div><p className="contact-kicker">UNE COLLABORATION À ENVISAGER ?</p><h2>Construisons la<br/><span>suite ensemble.</span></h2><p className="contact-desc">Vous recrutez, développez une infrastructure ou cherchez un profil polyvalent capable de relier technique et exécution ? Échangeons.</p><div className="contact-actions"><a className="btn btn-primary" href="mailto:olokombagnefrank@gmail.com?subject=Prise%20de%20contact%20professionnelle">Écrire un e-mail <Mail size={17}/></a><a className="btn btn-outline" href="https://wa.me/237690893508" target="_blank" rel="noreferrer">Contacter sur WhatsApp <ArrowUpRight size={17}/></a></div><div className="contact-details"><a href="mailto:olokombagnefrank@gmail.com"><AtSign size={15}/> olokombagnefrank@gmail.com</a><a href="tel:+237690893508"><Phone size={15}/> +237 690 893 508</a><span><MapPin size={15}/> Yaoundé, Cameroun</span></div><div className="cv-bottom"><span>MON PARCOURS EN VERSION PDF</span><a href="/CV_Olokombagne_Emmanuel.pdf" download>Télécharger le CV <Download size={16}/></a></div></div></section>
    <footer><div className="footer-brand">FO<span>.</span></div><p>EMMANUEL FRANK OLOKOMBAGNE <span>· PORTFOLIO PROFESSIONNEL</span></p><a href="#home">RETOUR EN HAUT ↑</a><small>© 2026 Emmanuel Frank Olokombagne</small></footer>
  </main>;
}
