'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, AtSign, BriefcaseBusiness, Check, ChevronDown, Code2, Download, ExternalLink, Globe2, Mail, MapPin, Menu, Network, Phone, RadioTower, Send, ShieldCheck, Sparkles, Terminal, X } from 'lucide-react';

const projects = [
  { n:'01', type:'E-COMMERCE · NEXT.JS', title:'Roma Market', desc:'Boutique en ligne mode & automobile. Catalogue de produits, sélection et parcours de commande orienté WhatsApp.', stack:'Next.js · Vercel', url:'https://roma-market-sepia.vercel.app', tag:'Produit digital' },
  { n:'02', type:'IMPACT SOCIAL · PROTOTYPE', title:'CARE N HOPE', desc:'Prototype de présence digitale pour une association humanitaire basée à Yaoundé.', stack:'Web · Cloudflare Workers', url:'https://wild-rice-eb8a.leonellgael.workers.dev', tag:'Prototype' },
  { n:'03', type:'REFONTE WEB · PROPOSITION', title:'DEMTOU Humanitaire', desc:'Proposition indépendante de refonte pour clarifier la présentation des actions et renforcer la présence en ligne.', stack:'Web · Cloudflare Workers', url:'https://spring-cherry-1b3a.leonellgael.workers.dev', tag:'Concept' }
];
const capabilities = [
  {icon:Network,title:'Réseaux & infrastructure',desc:'TCP/IP, LAN, Wi-Fi, DHCP, DNS, routeurs, switchs, MikroTik, Starlink et câblage structuré.'},
  {icon:RadioTower,title:'Vidéosurveillance IP',desc:'Installation et paramétrage de caméras IP/NVR, câblage, configuration et maintenance.'},
  {icon:ShieldCheck,title:'Systèmes & sécurité',desc:'Windows 10/11/Server, bases Linux, VMware en laboratoire, notions Active Directory et cybersécurité Cisco.'},
  {icon:Code2,title:'Création web',desc:'Sites vitrines et boutiques en ligne avec Next.js, déploiement Vercel et Cloudflare Workers.'},
  {icon:BriefcaseBusiness,title:'Pilotage opérationnel',desc:'Coordination d’équipe, organisation d’activités, suivi budgétaire, reporting et propositions commerciales.'},
  {icon:Sparkles,title:'Formation & communication',desc:'Transmission des compétences numériques, prise de parole, séminaires et marketing de terrain.'}
];

export default function Home() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{ const onScroll=()=>setScrolled(window.scrollY>24); window.addEventListener('scroll',onScroll); return ()=>window.removeEventListener('scroll',onScroll); },[]);
  const close=()=>setMenuOpen(false);
  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grid-overlay"/>
    <header className={`nav ${scrolled?'nav-solid':''}`}>
      <a className="brand" href="#home" onClick={close}><span className="brand-mark">FO<span>.</span></span><span className="brand-name">OLK<span> / PORTFOLIO</span></span></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav-links open':'nav-links'}><a href="#profil" onClick={close}>Profil</a><a href="#expertises" onClick={close}>Expertises</a><a href="#parcours" onClick={close}>Parcours</a><a href="#projets" onClick={close}>Projets</a><a className="nav-contact" href="#contact" onClick={close}>Me contacter <ArrowUpRight size={15}/></a></nav>
    </header>

    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="live-dot"/> DISPONIBLE POUR DE NOUVEAUX DÉFIS <span className="eyebrow-line"/></div>
        <p className="hero-kicker">TECHNOLOGIE · INFRASTRUCTURE · IMPACT</p>
        <h1>EMMANUEL FRANK<br/><span>OLOKOMBAGNE</span><i className="name-cursor"/></h1>
        <div className="hero-role"><span className="role-line"/> Réseaux & systèmes <b>·</b> Management opérationnel <b>·</b> Création digitale</div>
        <p className="hero-intro">Je connecte les infrastructures, les équipes et les idées pour transformer les besoins techniques en solutions concrètes.</p>
        <div className="hero-actions"><a className="btn btn-primary" href="#contact">Parlons de votre projet <ArrowUpRight size={17}/></a><a className="btn btn-ghost" href="/CV_Olokombagne_Emmanuel.pdf" download>Télécharger mon CV <Download size={16}/></a></div>
        <div className="hero-meta"><span><MapPin size={14}/> YAOUNDÉ, CAMEROUN</span><span className="meta-sep"/><span><Globe2 size={14}/> MOBILITÉ NATIONALE</span></div>
      </div>
      <div className="hero-visual">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
        <div className="portrait-frame"><Image src="/cv-image-000.png" alt="Portrait professionnel d’Emmanuel Frank Olokombagne" fill priority sizes="(max-width: 800px) 75vw, 430px"/></div>
        <div className="portrait-scan"/><div className="visual-corner corner-tl"/><div className="visual-corner corner-br"/>
        <div className="float-card card-top"><span className="mini-icon"><Network size={15}/></span><span><b>INFRASTRUCTURE</b><small>Réseaux & systèmes</small></span><span className="signal-bars"><i/><i/><i/><i/></span></div>
        <div className="float-card card-bottom"><span className="status-check"><Check size={15}/></span><span><b>ORIENTÉ SOLUTIONS</b><small>Technique · Terrain · Résultats</small></span></div>
        <div className="visual-index">FIG. 01 <span>— PROFILE / 2026</span></div>
      </div>
      <a className="scroll-cue" href="#profil"><span>FAIRE DÉFILER</span><ChevronDown size={15}/></a>
    </section>

    <section className="proof-strip"><div className="proof-inner"><div><strong>12</strong><span>personnes coordonnées<br/>en équipe opérationnelle</span></div><div><strong>4 <em>→</em> 15</strong><span>apprenants dans le parcours<br/>de formation digitale</span></div><div><strong>02<small>e</small></strong><span>de promotion · DQP<br/>Maintenance des réseaux</span></div><div><strong>07<small>e</small></strong><span>rang national<br/>à l’examen DQP</span></div></div></section>

    <section className="section section-wrap" id="profil"><div className="section-heading"><span className="section-no">01 / PROFIL</span><span className="section-rule"/><span className="section-aside">UNE APPROCHE TRANSVERSALE</span></div>
      <div className="about-grid"><div><p className="display-copy">La technique ne vaut que par <span>ce qu’elle permet de construire.</span></p><div className="about-underline"/></div><div className="about-text"><p>Technicien réseaux et systèmes chez KTC-Center depuis décembre 2024, j’ai évolué vers la responsabilité opérationnelle d’un centre de formation. Mon parcours associe intervention technique, encadrement, pédagogie et développement d’activités.</p><p>J’aime comprendre un environnement, structurer une réponse et la mener jusqu’à sa mise en œuvre — qu’il s’agisse d’une infrastructure réseau, d’une équipe ou d’un produit web.</p><div className="about-signature">EMMANUEL FRANK OLOKOMBAGNE <span>— PROFIL PROFESSIONNEL</span></div></div></div>
    </section>

    <section className="section section-wrap" id="expertises"><div className="section-heading"><span className="section-no">02 / EXPERTISES</span><span className="section-rule"/><span className="section-aside">COMPÉTENCES EN ACTION</span></div><div className="expertise-intro"><h2>Des compétences<br/><span>qui se croisent.</span></h2><p>Un profil hybride, à l’intersection de l’exploitation IT, de la transmission et de la réalisation digitale.</p></div>
      <div className="capability-grid">{capabilities.map((c,i)=>{const Icon=c.icon;return <article className="capability" key={c.title}><div className="cap-top"><span>0{i+1}</span><Icon size={20}/></div><h3>{c.title}</h3><p>{c.desc}</p><div className="cap-bottom"><span>DOMAIN / 0{i+1}</span><ArrowUpRight size={15}/></div></article>})}</div>
    </section>

    <section className="section timeline-section" id="parcours"><div className="section-wrap"><div className="section-heading"><span className="section-no">03 / PARCOURS</span><span className="section-rule"/><span className="section-aside">EXPÉRIENCE & FORMATION</span></div><div className="timeline-grid"><div><h2>Construire.<br/><span>Transmettre.</span><br/>Faire évoluer.</h2><p className="timeline-lead">Une progression fondée sur la polyvalence, l’apprentissage continu et la prise de responsabilités.</p></div><div className="timeline-list"><article className="timeline-item current"><div className="timeline-date">MARS 2026 — AUJOURD’HUI <span>POSTE ACTUEL</span></div><h3>Responsable de Centre — Directeur</h3><p className="timeline-place">KTC-Center Bertoua · Centre agréé MINEFOP</p><ul><li>Direction opérationnelle d’une équipe de 12 personnes.</li><li>Conception et soumission du projet KTC Campus International.</li><li>Migration réseau Camtel vers Starlink, reconfiguration IP et NVR.</li><li>Marketing de terrain, séminaires et gestion de budgets d’activités.</li></ul></article><article className="timeline-item"><div className="timeline-date">DÉC. 2024 — MARS 2026</div><h3>Technicien Réseaux & Systèmes / Formateur</h3><p className="timeline-place">KTC-Center Bertoua · Centre agréé MINEFOP</p><ul><li>Installation et maintenance de réseaux, routeurs, switchs et Wi-Fi.</li><li>Installation de vidéosurveillance IP/NVR et maintenance informatique.</li><li>Lancement de la formation digitale : de 4 apprenants à la première promotion à 15 à la troisième.</li><li>Enseignement : bureautique, maintenance réseaux, infographie et initiation IA.</li></ul></article><article className="timeline-item"><div className="timeline-date">2023</div><h3>DQP — Maintenance des réseaux informatiques</h3><p className="timeline-place">MINEFOP · Cameroun</p><p className="timeline-desc">2ᵉ de promotion · 7ᵉ rang national.</p></article><article className="timeline-item"><div className="timeline-date">CERTIFICATIONS</div><h3>Cisco Networking Academy</h3><p className="timeline-place">Cybersécurité · Administration réseau avancée / parcours CCNA</p><p className="timeline-desc">Certificats de formation.</p></article></div></div></div></section>

    <section className="section section-wrap" id="projets"><div className="section-heading"><span className="section-no">04 / SÉLECTION DE PROJETS</span><span className="section-rule"/><span className="section-aside">DU CONCEPT AU DÉPLOIEMENT</span></div><div className="projects-header"><h2>Le travail<br/><span>parle.</span></h2><p>Quelques réalisations web et initiatives techniques qui illustrent ma capacité à passer de l’idée à une première version concrète.</p></div><div className="project-list">{projects.map(p=><a className="project-row" href={p.url} target="_blank" rel="noreferrer" key={p.n}><div className="project-num">{p.n}</div><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><span className="project-stack">{p.stack}</span></div><div className="project-tag">{p.tag}</div><div className="project-arrow"><ArrowUpRight size={21}/></div></a>)}</div><div className="project-note"><Terminal size={16}/> Les prototypes et propositions sont présentés comme tels ; ils ne sont pas revendiqués comme des déploiements clients officiels.</div></section>

    <section className="section credentials"><div className="section-wrap"><div className="section-heading"><span className="section-no">05 / ENVIRONNEMENT</span><span className="section-rule"/><span className="section-aside">OUTILS · LANGUES · MÉTHODE</span></div><div className="credential-grid"><div><h3>Outils & environnements</h3><div className="chip-list">{['Windows 10/11','Windows Server','Linux — bases','VMware','MikroTik','Starlink','Office 365','Canva','Photoshop','CapCut','WhatsApp Business','Next.js','Vercel','Cloudflare Workers'].map(x=><span key={x}>{x}</span>)}</div></div><div><h3>Langues</h3><div className="language-list"><div><span>Français</span><b>Courant</b></div><div><span>Anglais</span><b>Fonctionnel</b></div><div><span>Allemand</span><b>Notions</b></div><div><span>Espagnol</span><b>Scolaire</b></div></div></div></div></div></section>

    <section className="contact-section" id="contact"><div className="contact-glow"/><div className="section-wrap contact-content"><div className="section-heading"><span className="section-no">06 / CONTACT</span><span className="section-rule"/><span className="section-aside">OUVERT AUX OPPORTUNITÉS</span></div><p className="contact-kicker">UNE COLLABORATION À ENVISAGER ?</p><h2>Construisons la<br/><span>suite ensemble.</span></h2><p className="contact-desc">Vous recrutez, développez une infrastructure ou cherchez un profil polyvalent capable de relier technique et exécution ? Échangeons.</p><div className="contact-actions"><a className="btn btn-primary" href="mailto:olokombagnefrank@gmail.com?subject=Prise%20de%20contact%20professionnelle">Écrire un e-mail <Mail size={17}/></a><a className="btn btn-outline" href="https://wa.me/237690893508" target="_blank" rel="noreferrer">Contacter sur WhatsApp <ArrowUpRight size={17}/></a></div><div className="contact-details"><a href="mailto:olokombagnefrank@gmail.com"><AtSign size={15}/> olokombagnefrank@gmail.com</a><a href="tel:+237690893508"><Phone size={15}/> +237 690 893 508</a><span><MapPin size={15}/> Yaoundé, Cameroun</span></div><div className="cv-bottom"><span>MON PARCOURS EN VERSION PDF</span><a href="/CV_Olokombagne_Emmanuel.pdf" download>Télécharger le CV <Download size={16}/></a></div></div></section>
    <footer><div className="footer-brand">FO<span>.</span></div><p>EMMANUEL FRANK OLOKOMBAGNE <span>· PORTFOLIO PROFESSIONNEL</span></p><a href="#home">RETOUR EN HAUT ↑</a><small>© 2026 — CONÇU AVEC EXIGENCE.</small></footer>
  </main>;
}
