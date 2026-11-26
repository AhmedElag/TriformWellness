import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { services, team, reviews, contact, plans, products, stripePublishableKey } from './content';
import './styles.css';
import ReviewShowcase from './ReviewShowcase';

const NavContext = createContext();
const routeFromLocation = () => (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/';
const pageOf = route => { const page=route.split('/')[1] || 'home'; return page==='stories'?'reviews':page; };
const pageTitles = { home: 'Move better. Live more.', services: 'Care in every form.', team: 'Good people. In your corner.', reviews: 'Reviews from our community.', contact: 'Let’s start with you.', shop: 'Wear your wellness.' };

function Icon({ name, size = 22, ...rest }) {
  const shapes = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></>,
    services: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v3" /></>,
    chat: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-2 2V11.5a9.5 9.5 0 0 1 19 0Z" /><path d="M7 11h10M7 15h6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    phone: <path d="m21 16-4-2-2 2a14 14 0 0 1-7-7l2-2-2-4H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    location: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{shapes[name] || shapes.sun}</svg>;
}

function Link({ to, children, className = '', onClick, ...props }) {
  const { navigate } = useContext(NavContext);
  return <a href={`#${to}`} className={className} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault(); navigate(to);
  }} {...props}>{children}</a>;
}
const Button = ({ to, children, variant = '', ...props }) => <Link to={to} className={`button ${variant}`} {...props}>{children}</Link>;
const External = ({ href, children, className = '', ...props }) => <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
function Reveal({ children, className = '', ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => { if (entries[0].isIntersecting) { node.classList.add('is-visible'); observer.disconnect(); } }, { threshold: .06 });
    node.classList.add('will-reveal'); observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} {...props}>{children}</div>;
}
function Eyebrow({ children }) { return <span className="eyebrow">{children}</span>; }
function PageIntro({ eyebrow, title, text, children }) {
  return <section className="page-intro wrap"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1>{text && <p className="intro-text">{text}</p>}{children}</section>;
}
function Header({ page }) {
  return <>
    <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
    <header className="header"><div className="wrap header-inner">
      <Link to="/" className="brand" aria-label="Triform Wellness home"><img src="/images/logo.webp" width="993" height="283" alt="Triform Wellness" /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{[['/','Home','home'],['/services','Services','services'],['/reviews','Reviews','reviews']].map(([to,label,id]) => <Link key={id} to={to} aria-current={page===id ? 'page' : undefined}>{label}</Link>)}</nav>
      <Link to="/contact" className="header-book" aria-current={page==='contact' ? 'page' : undefined}>Let’s talk</Link>
    </div></header>
    <nav className="mobile-nav" aria-label="Quick navigation">{[['/','Home','home','home'],['/services','Services','services','services'],['/reviews','Reviews','reviews','star'],['/contact','Contact','contact','chat']].map(([to,label,id,icon]) => <Link key={id} to={to} aria-current={page===id?'page':undefined}><Icon name={icon}/><span>{label}</span></Link>)}</nav>
  </>;
}
function NextChapter({ label = 'YOUR NEXT CHAPTER', title, text, to, cta }) {
  return <section className="next-chapter"><div className="wrap next-inner"><Reveal><Eyebrow>{label}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}<Button to={to} variant="lime">{cta}</Button></Reveal><div className="chapter-mark" aria-hidden="true"><span/><span/><span/></div></div></section>;
}
function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-top"><div><Link to="/" className="brand"><img src="/images/logo.webp" width="993" height="283" alt="Triform Wellness home" loading="lazy" /></Link><p>Move better. Feel better. Live better.</p><span className="footer-location">{contact.location}</span></div><nav aria-label="Footer navigation"><Link to="/services">Services</Link><Link to="/team">Our people</Link><Link to="/reviews">Reviews</Link><Link to="/shop">TFW shop</Link></nav><div className="footer-connect"><a href={contact.mailto}>{contact.email}</a><a href={contact.tel}>{contact.phone}</a><External href={contact.instagram} className="social-link"><Icon name="instagram" size={18}/>Instagram</External></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Triform Wellness</span><span>Developed by Ahmed Elag</span></div></div></footer>;
}
function Home() {
  return <>
    <section className="home-hero wrap">
      <div className="hero-copy"><Eyebrow>WELLNESS, ON YOUR TERMS</Eyebrow><h1>A little care.<br/>A better<br/><span>everyday.</span></h1><p>Stretch, recover, get stronger.<br/>With people who get you.</p><div className="hero-actions"><Button to="/services">Find your fit</Button><Link to="/team" className="text-link">Meet your team</Link></div><span className="hero-location"><Icon name="location" size={17}/>{contact.location}</span></div>
      <div className="hero-image"><img src="/images/hero.webp" alt="A Triform Wellness coach spotting a client during a bench press" width="1152" height="1536" fetchPriority="high"/><div className="photo-note"><Icon name="sun" size={24}/><div><strong>Feel more like you.</strong><span>Care at your pace.</span></div></div></div>
    </section>
    <section className="care-section wrap"><Reveal className="care-heading"><Eyebrow>CARE IN EVERY FORM</Eyebrow><h2>Your body.<br/><span>Your way forward.</span></h2><p>Find what feels right for you.</p></Reveal><div className="care-links">{services.map(s => <Reveal key={s.id}><Link to={`/services/${s.id}`} className="care-link"><div><span className="service-name">{s.name}</span><h3>{s.tagline}</h3></div><span className="care-plus"><Icon name="plus"/></span></Link></Reveal>)}</div></section>
    <section className="people-section"><div className="wrap"><Reveal className="section-top"><div><Eyebrow>THE PEOPLE BEHIND THE CARE</Eyebrow><h2>In your corner.</h2></div><Link className="text-link" to="/team">Get to know us</Link></Reveal><div className="people-grid">{team.map(p => <Reveal key={p.id}><Link to={`/team/${p.id}`} className={`person-preview person-${p.id}`}><div className="person-photo"><img src={p.image} alt={p.displayName} width="900" height={p.id==='roman'?'1337':'1200'} loading="lazy"/></div><div className="person-label"><h3>{p.name}</h3><span>{p.id==='roman'?'Osteopathy':'Training & stretch therapy'}</span></div></Link></Reveal>)}</div></div></section>
    <section className="home-story wrap"><Reveal><Eyebrow>A FEW WORDS FROM OUR PEOPLE</Eyebrow><div className="quote-symbol" aria-hidden="true">“</div><blockquote>He’s attentive, knowledgeable, and adjusts the training based on how my body is responding.</blockquote><div className="quote-credit"><span>Andeena Wen <span className="muted">· Google review</span></span><Link to="/reviews" className="text-link">More reviews</Link></div></Reveal></section>
    <NextChapter title={<>Your next step.<br/>At your pace.</>} text="A little support can go a long way." to="/services" cta="Find your fit"/>
  </>;
}
function PlanCard({ plan }) {
  return <article className={`plan-card plan-${plan.id}`} aria-labelledby={`plan-${plan.id}`}><div className="plan-top"><h3 id={`plan-${plan.id}`}>{plan.name}</h3><p className="price"><strong>${plan.price}</strong><span>/month</span></p><p className="commitment">{plan.commitment}</p></div><ul className="feature-list" role="list">{plan.features.map(feature => <li key={feature}><span className="check-circle"><Icon name="check" size={16}/></span><span>{feature}</span></li>)}</ul><Button to="/contact" variant={plan.id==='complete'?'':'outline'}>Get started<span className="sr-only"> with {plan.name}</span></Button></article>;
}
function Services({ route }) {
  const { navigate } = useContext(NavContext);
  const requested = route.split('/')[2];
  const selected = services.find(s => s.id === requested) || services[0];
  const tabRefs = useRef([]);
  const selectByKey = (event, index) => {
    let next=index;
    if (['ArrowRight','ArrowDown'].includes(event.key)) next=(index+1)%services.length;
    else if (['ArrowLeft','ArrowUp'].includes(event.key)) next=(index+services.length-1)%services.length;
    else if (event.key==='Home') next=0;
    else if (event.key==='End') next=services.length-1;
    else return;
    event.preventDefault(); navigate(`/services/${services[next].id}`); tabRefs.current[next]?.focus();
  };
  return <>
    <PageIntro eyebrow="A WAY FORWARD, FOR EVERY BODY" title={<>Care in<br/><span>every form.</span></>} text="A little movement. A little recovery. A plan that fits you."/>
    <section className="services-section wrap"><div className="service-tabs" role="tablist" aria-label="Choose a service">{services.map((s,i) => <button key={s.id} ref={node=>tabRefs.current[i]=node} id={`tab-${s.id}`} role="tab" aria-controls={selected.id===s.id?`panel-${s.id}`:undefined} aria-selected={selected.id===s.id} tabIndex={selected.id===s.id?0:-1} onClick={()=>navigate(`/services/${s.id}`)} onKeyDown={e=>selectByKey(e,i)}>{s.name}</button>)}</div>
      <div key={selected.id} id={`panel-${selected.id}`} role="tabpanel" tabIndex={0} aria-labelledby={`tab-${selected.id}`} className={`service-detail ${selected.id==='online'?'online-detail':''}`}>
        {selected.id==='online' ? <><div className="online-heading"><Eyebrow>TRAIN FROM ANYWHERE</Eyebrow><h2>Your goals.<br/><span>Your schedule.</span></h2><p>Choose the support that fits. Both plans include Trainerize app access.</p></div><div className="plan-grid">{plans.map(plan=><PlanCard key={plan.id} plan={plan}/>)}</div></> : <div className="service-split"><div className={`service-image image-${selected.id}`}><img src={selected.image} alt={selected.id==='osteo'?'Roman, Osteopathic Manual Practitioner':selected.id==='stretch'?'Assisted stretching at Triform Wellness':'One-on-one personal training at Triform Wellness'} loading="eager" width="900" height="1300"/></div><div className="service-copy"><Eyebrow>{selected.name}</Eyebrow><h2>{selected.tagline}</h2><p>{selected.description}</p><ul className="feature-list" role="list">{selected.features.map(f=><li key={f}><span className="check-circle"><Icon name="check" size={16}/></span><span>{f}</span></li>)}</ul>{selected.id==='osteo'?<External className="button" href={contact.jane}>Book with Roman</External>:<Button to="/contact">Let’s make a plan</Button>}{selected.id==='osteo'&&<span className="booking-hint">Choose your appointment on Jane.</span>}</div></div>}
      </div>
      <div className="service-help"><span>Not sure where to start?</span><Link to="/contact" className="text-link">Let’s talk it through.</Link></div>
    </section>
    <NextChapter label="CARE STARTS WITH CONNECTION" title={<>Good people.<br/>In your corner.</>} to="/team" cta="Meet your team"/>
  </>;
}
function Team({ route }) {
  const targetId=route.split('/')[2];
  useEffect(()=>{if(!targetId)return;const frame=requestAnimationFrame(()=>document.getElementById(`person-${targetId}`)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));return()=>cancelAnimationFrame(frame);},[targetId]);
  return <>
    <PageIntro eyebrow="OUR PEOPLE" title={<>People first.<br/><span>Always.</span></>} text="Different strengths. The same care for you."/>
    <section className="team-section wrap">{team.map((p,index)=><Reveal className={`team-profile ${index%2?'profile-reverse':''}`} key={p.id} id={`person-${p.id}`}><div className={`profile-image person-${p.id}`}><img src={p.image} alt={p.displayName} width="900" height={p.id==='roman'?'1337':'1200'} loading="lazy"/></div><div className="profile-copy"><Eyebrow>{p.role}</Eyebrow><h2>{p.name}.</h2><p>{p.bio}</p><details className="profile-details"><summary>{p.credentials.length?'Qualifications':'Approach'}<Icon name="plus" size={20}/></summary><ul>{(p.credentials.length?p.credentials:p.approach).map(c=><li key={c}>{c}</li>)}</ul></details>{p.id==='roman'?<External href={contact.jane} className="button outline">Book with Roman</External>:<Button to="/contact" variant="outline">Start a conversation</Button>}</div></Reveal>)}</section>
    <NextChapter label="EXPERIENCES, IN THEIR OWN WORDS" title={<>Their words.<br/>Your next chapter.</>} to="/reviews" cta="Read reviews"/>
  </>;
}
function Reviews() {
  return <>
    <PageIntro eyebrow="REVIEWS" title={<>Good care.<br/><span>In their words.</span></>} text="Real experiences from our community."/>
    <section className="reviews-section wrap">
      <ReviewShowcase reviews={reviews}/>
      <External href="https://www.google.com/search?q=triformwellness+reviews" className="text-link google-link">More reviews on Google</External>
    </section>
    <NextChapter title={<>Let’s find<br/>your starting point.</>} text="A free conversation. A plan for what comes next." to="/contact" cta="Let’s talk"/>
  </>;
}
function Contact() {
  return <>
    <PageIntro eyebrow="YOUR NEXT STEP" title={<>Let’s start<br/><span>with you.</span></>} text="Tell us what you need. We’ll take it from there."/>
    <section className="contact-section wrap"><div className="booking-grid"><Reveal className="booking-card consultation-card"><span className="small-label">NOT SURE WHERE TO START?</span><h2>A conversation<br/>is a good start.</h2><p>Meet with us for a free 30-minute consultation.</p><External href={contact.calendly} className="button">Choose a time</External><span className="booking-hint">Book your free consultation on Calendly.</span></Reveal><Reveal className="booking-card roman-booking"><div className="roman-avatar"><img src="/images/roman.webp" alt="Roman" width="900" height="1337" loading="lazy"/></div><span className="small-label">OSTEOPATHY</span><h2>Book with<br/>Roman.</h2><p>Personalized, hands-on care. Choose an appointment that suits you.</p><External href={contact.jane} className="button outline">Find an appointment</External><span className="booking-hint">Book osteopathy directly on Jane.</span></Reveal></div><Reveal className="contact-links"><div><Eyebrow>A HELLO WORKS, TOO</Eyebrow><h2>We’re here.</h2></div><div className="contact-methods"><a href={contact.tel}><Icon name="phone"/><span>{contact.phone}</span></a><a href={contact.mailto}><Icon name="mail"/><span>{contact.email}</span></a><External href={contact.instagram}><Icon name="instagram"/><span>{contact.instagramLabel}</span></External><span className="contact-location"><Icon name="location"/>{contact.location}</span></div></Reveal></section>
    <NextChapter label="TAKE YOUR TIME" title={<>A plan that<br/>feels like you.</>} to="/services" cta="Find your fit"/>
  </>;
}
function Shop() {
  useEffect(()=>{ if(!document.querySelector('script[data-stripe-buy]')) { const s=document.createElement('script');s.src='https://js.stripe.com/v3/buy-button.js';s.async=true;s.dataset.stripeBuy='true';document.head.appendChild(s); } },[]);
  return <><PageIntro eyebrow="TFW SHOP" title={<>Wear your<br/><span>wellness.</span></>} text="The everyday TFW oversized tee."/><section className="shop-section wrap"><div className="product-grid">{products.map(p=><Reveal className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} width="1200" height="960" loading="lazy"/></div><h2>{p.name}</h2><p>{p.price}</p><stripe-buy-button buy-button-id={p.buyButtonId} publishable-key={stripePublishableKey}></stripe-buy-button><span className="booking-hint">Secure checkout with Stripe.</span></Reveal>)}</div></section><NextChapter title={<>Feeling good<br/>starts here.</>} to="/contact" cta="Let’s talk"/></>;
}
function App() {
  const [route,setRoute]=useState(routeFromLocation);
  const page=pageOf(route);
  const mainRef=useRef(null);
  const currentRef=useRef(route); currentRef.current=route;
  const navigate = (to, fromHistory=false) => {
    if(to===currentRef.current)return;
    const changingPage=pageOf(to)!==pageOf(currentRef.current);
    const change=()=>{if(!fromHistory)history.pushState(null,'',`#${to}`);flushSync(()=>setRoute(to));if(changingPage){window.scrollTo({top:0,behavior:'instant'});mainRef.current?.focus({preventScroll:true});}};
    if(changingPage&&document.startViewTransition&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(change);
    else change();
  };
  useEffect(()=>{const sync=()=>navigate(routeFromLocation(),true);window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync);return()=>{window.removeEventListener('popstate',sync);window.removeEventListener('hashchange',sync);};},[]);
  useEffect(()=>{document.title=`${pageTitles[page]||pageTitles.home} — Triform Wellness`;},[page]);
  const content = page==='services'?<Services route={route}/>:page==='team'?<Team route={route}/>:page==='reviews'?<Reviews/>:page==='contact'?<Contact/>:page==='shop'?<Shop/>:<Home/>;
  return <NavContext.Provider value={{navigate,route}}><Header page={page}/><main id="main" ref={mainRef} tabIndex="-1" key={page}>{content}</main><Footer/></NavContext.Provider>;
}

createRoot(document.getElementById('root')).render(<App/>);
