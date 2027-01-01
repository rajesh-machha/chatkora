'use client';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Check, ChevronDown, Facebook, Instagram, Leaf, Linkedin, Menu, Minus, Plus, ShoppingBag, X, Youtube, Truck, ShieldCheck, Sparkles, Utensils, PackageCheck } from 'lucide-react';

type PackKind = 'jar'|'pouch'|'sachet'|'pack100'|'tub5';
type Product = { id: string; name: string; size: string; price: number; note: string; tag: string; kind: PackKind };
const products: Product[] = [
  { id:'jar', name:'Signature Mint Chutney', size:'250 g · Glass jar', price:249, note:'A premium table companion for everyday meals.', tag:'Signature Jar', kind:'jar' },
  { id:'pouch', name:'Signature Mint Chutney', size:'200 g · Resealable pouch', price:179, note:'An easy, everyday format made for the fridge.', tag:'Everyday Favourite', kind:'pouch' },
  { id:'sachet', name:'Food-service sachets', size:'15 g · Single serve', price:0, note:'Convenient portions for restaurants and takeaway.', tag:'For Business', kind:'sachet' },
];
function Pack({kind,src:overrideSrc,alt:overrideAlt}:{kind:PackKind;src?:string;alt?:string}) {
 const assets:Record<PackKind,{src:string;alt:string}> = {
  jar:{src:'/products/chatkora-250g-glass-jar.webp',alt:'CHATKORA Mint Chutney 250 g glass jar'},
  pouch:{src:'/products/chatkora-200g-pouch.webp',alt:'CHATKORA Mint Chutney 200 g retail pouch'},
  sachet:{src:'/products/chatkora-15g-sachet.webp',alt:'CHATKORA Mint Chutney 15 g single-serving sachet'},
  pack100:{src:'/products/chatkora-100g-pack.webp',alt:'CHATKORA Mint Chutney 100 g pouch format concept'},
  tub5:{src:'/products/chatkora-5kg-foodservice-tub.webp',alt:'CHATKORA Mint Chutney 5 kg food-service tub format concept'}
 };
 const asset=assets[kind];
 return <div className={`pack pack-${kind}`}><img className="pack-photo" src={overrideSrc||asset.src} alt={overrideAlt||asset.alt}/></div>;
}
function HeroCarousel(){
 const [heroSlide,setHeroSlide]=useState(0);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let rotationId:number|undefined;
  const start=()=>{
   if(rotationId!==undefined) return;
   rotationId=window.setInterval(()=>setHeroSlide(currentSlide=>(currentSlide+1)%3),2000);
  };
  const stop=()=>{
   if(rotationId!==undefined){window.clearInterval(rotationId);rotationId=undefined;}
  };
  const updateVisibility=()=>document.hidden?stop():start();
  updateVisibility();
  document.addEventListener('visibilitychange',updateVisibility);
  return ()=>{stop();document.removeEventListener('visibilitychange',updateVisibility);};
 },[]);
 return <>
  <div className="hero-product-family hero-modern-family hero-carousel" aria-roledescription="carousel" aria-label="CHATKORA product formats">
   {(['sachet','pouch','jar'] as const).map((kind,index)=>{
    const position=(index-heroSlide+3)%3;
    const slot=position===0?'active':position===1?'right':'left';
    return <div className={`hero-product hero-carousel-product hero-carousel-${slot}`} key={kind} aria-hidden={position!==0}>
     <Pack kind={kind}/>
    </div>;
   })}
  </div>
  <div className="hero-carousel-caption" aria-live="polite">
   {heroSlide===0?<><b>15 g</b><span>ON-THE-GO</span></>:heroSlide===1?<><b>200 g</b><span>EVERYDAY</span></>:<><b>250 g</b><span>SIGNATURE JAR</span></>}
  </div>
 </>;
}

export default function Home(){
 const [cart,setCart]=useState<Record<string,number>>({}); const [cartOpen,setCartOpen]=useState(false); const [menuOpen,setMenuOpen]=useState(false); const [activeNav,setActiveNav]=useState(''); const [contactSent,setContactSent]=useState(false);
 const [productSides,setProductSides]=useState<Record<string,'front'|'back'>>({jar:'front',pouch:'front',sachet:'front'});
 const [imagePreview,setImagePreview]=useState<{product:Product;side:'front'|'back'}|null>(null);
 const backImages:Record<string,string>={jar:'/products/chatkora-250g-glass-jar-back.webp',pouch:'/products/chatkora-200g-pouch-back.webp',sachet:'/products/chatkora-15g-sachet-back.webp'};
 const productImage=(product:Product,side:'front'|'back')=>side==='back'?backImages[product.id]:({jar:'/products/chatkora-250g-glass-jar.webp',pouch:'/products/chatkora-200g-pouch.webp',sachet:'/products/chatkora-15g-sachet.webp'} as Record<string,string>)[product.id];
 useEffect(()=>{if(!imagePreview)return;const onKeyDown=(event:KeyboardEvent)=>{if(event.key==='Escape')setImagePreview(null)};window.addEventListener('keydown',onKeyDown);return()=>window.removeEventListener('keydown',onKeyDown)},[imagePreview]);
 useEffect(()=>{
  const sectionIds=['shop','story','experience','b2b'];
  const updateActiveNav=()=>{
   const marker=window.scrollY+150;
   let current='';
   for(const id of sectionIds){
    const section=document.getElementById(id);
    if(section && section.offsetTop<=marker) current=id;
   }
   setActiveNav(current);
  };
  updateActiveNav();
  window.addEventListener('scroll',updateActiveNav,{passive:true});
  window.addEventListener('resize',updateActiveNav);
  return ()=>{
   window.removeEventListener('scroll',updateActiveNav);
   window.removeEventListener('resize',updateActiveNav);
  };
 },[]);
 // Keep the hero carousel running independently of navigation and other UI state.
 useEffect(()=>{
  const revealSelector=[
   '.trust-strip > div',
   '.shop-section > .section-heading',
   '.product-card',
   '.format-roadmap',
   '.shop-section > .concept-note',
   '.story-art',
   '.story-copy',
   '.experience > .center-heading',
   '.occasion',
   '.b2b-inner > div',
   '.closing > *',
   '.contact-intro',
   '.contact-panel',
   'footer .footer-top > div'
  ].join(',');
  const targets=Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)){
   targets.forEach(target=>target.dataset.scrollRevealed='true');
   return;
  }
  const siblingCounts=new Map<Element,number>();
  targets.forEach(target=>{
   const parent=target.parentElement||document.body;
   const index=siblingCounts.get(parent)||0;
   siblingCounts.set(parent,index+1);
   target.style.setProperty('--scroll-reveal-delay',`${Math.min(index,4)*90}ms`);
   target.dataset.scrollReveal='pending';
  });
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     (entry.target as HTMLElement).dataset.scrollRevealed='true';
     observer.unobserve(entry.target);
    }
   });
  },{threshold:0.12,rootMargin:'0px 0px -36px 0px'});
  targets.forEach(target=>observer.observe(target));
  return ()=>observer.disconnect();
 },[]);
 const count=Object.values(cart).reduce((a,b)=>a+b,0); const total=useMemo(()=>products.reduce((s,p)=>s+(cart[p.id]||0)*p.price,0),[cart]);
 const add=(id:string)=>setCart(v=>({...v,[id]:(v[id]||0)+1})); const change=(id:string,delta:number)=>setCart(v=>({...v,[id]:Math.max(0,(v[id]||0)+delta)}));
 const scroll=(id:string)=>{setActiveNav(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenuOpen(false)};
 return <main>
  <div className="announcement"><span>Made for the moments that deserve more flavour.</span><a href="#b2b" onClick={e=>{e.preventDefault();scroll('b2b')}}>Food-service & bulk enquiries <ArrowUpRight size={13}/></a></div>
  <header className="site-header"><button className="mobile-menu" aria-label="Open menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><a className="brand" href="#top" aria-label="CHATKORA home" onClick={e=>{e.preventDefault();setActiveNav('');setMenuOpen(false);window.scrollTo({top:0,behavior:'smooth'});}}><img src="/brand/chatkora-approved-logo-reference.webp" alt="CHATKORA — Flavour That Brings Food Alive."/></a><nav className={menuOpen?'nav nav-open':'nav'}><a className={activeNav==='shop'?'active':''} aria-current={activeNav==='shop'?'location':undefined} href="#shop" onClick={e=>{e.preventDefault();scroll('shop')}}><ShoppingBag aria-hidden="true" size={18}/><span className="nav-label">Shop</span></a><a className={activeNav==='story'?'active':''} aria-current={activeNav==='story'?'location':undefined} href="#story" onClick={e=>{e.preventDefault();scroll('story')}}><BookOpen aria-hidden="true" size={18}/><span className="nav-label">Our Story</span></a><a className={activeNav==='experience'?'active':''} aria-current={activeNav==='experience'?'location':undefined} href="#experience" onClick={e=>{e.preventDefault();scroll('experience')}}><Sparkles aria-hidden="true" size={18}/><span className="nav-label">The <span className="nav-brand-word">CHATKORA</span> Experience</span></a><a className={activeNav==='b2b'?'active':''} aria-current={activeNav==='b2b'?'location':undefined} href="#b2b" onClick={e=>{e.preventDefault();scroll('b2b')}}><BriefcaseBusiness aria-hidden="true" size={18}/><span className="nav-label">For Business</span></a></nav><div className="header-actions"><button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>Bag</span><b>{count}</b></button></div></header>
  <section className="hero hero-modern" id="top">
   <div className="hero-copy hero-modern-copy">
    <div className="hero-kicker"><span className="kicker-dot"/> THE SIGNATURE MINT CHUTNEY <span className="kicker-rule"/></div>
    <h1><span className="hero-headline-first">A little dip.<img className="hero-headline-leaf" src="/brand/chatkora-three-leaf-clean.webp" width={900} height={487} alt="" aria-hidden="true" /></span><br/><em>A lot of delight.</em></h1>
    <p>Meet the vibrant sidekick your favourite foods have been waiting for. CHATKORA brings a lively mint-chutney moment to snacks, meals and menus.</p>
    <div className="hero-actions"><button className="button button-dark" onClick={()=>scroll('shop')}>Discover the range <ArrowRight size={17}/></button><button className="text-link" onClick={()=>scroll('story')}>The story behind the flavour <ArrowUpRight size={16}/></button></div>
    <div className="hero-highlights"><span><i><Leaf size={15}/></i><b>Mint-led flavour</b></span><span><i><Utensils size={15}/></i><b>Made for every table</b></span></div>
   </div>
   <div className="hero-art hero-modern-art">
    <div className="hero-stage-glow"/><div className="stage-ring stage-ring-one"/><div className="stage-ring stage-ring-two"/>
    <div className="hero-stage-topline"><span>MEET YOUR NEW TABLE FAVOURITE</span><span>CHATKORA®</span></div>
    <HeroCarousel/>

    <div className="hero-stage-footer"><span className="stage-flourish">✳</span><b>One Signature Flavour.</b><span>Three ways to enjoy.</span><span className="stage-flourish">✳</span></div>
   </div>
  </section>
  <section className="trust-strip"><div><Leaf/><span>Big flavour, everyday joy</span></div><div><Sparkles/><span>Inspired by Indian kitchens</span></div><div><Utensils/><span>At home or on the menu</span></div><div><PackageCheck/><span>Thoughtful pack formats</span></div></section>
  <section className="shop-section section-wrap" id="shop"><div className="section-heading"><div><div className="eyebrow">THE FLAVOUR LINE-UP</div><h2>One signature flavour.<br/><em>Formats for every table.</em></h2></div><p>Explore our planned retail and food-service formats. Product details and commercial availability will be confirmed before launch.</p></div><div className="product-grid">{products.map(p=>{const selectedSide=productSides[p.id]||'front';const selectedSrc=productImage(p,selectedSide);return <article className="product-card" key={p.id}><div className={`product-visual visual-${p.kind}`}><span className="product-tag">{p.tag}</span><Pack kind={p.kind} src={selectedSrc} alt={`CHATKORA ${p.size} ${selectedSide} image`}/><button type="button" aria-label={`Open large ${selectedSide} image for ${p.size}`} title="View full image" onClick={()=>setImagePreview({product:p,side:selectedSide})} style={{position:'absolute',top:10,right:10,zIndex:6,width:34,height:34,border:'1px solid rgba(7,93,42,.2)',borderRadius:'50%',background:'rgba(255,253,245,.94)',color:'#075d2a',display:'grid',placeItems:'center',boxShadow:'0 2px 8px rgba(0,0,0,.12)'}}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button><div className="product-image-thumbnails" role="group" aria-label="Choose product image">{(['front','back'] as const).map(side=><button className={`product-thumbnail${selectedSide===side?' is-selected':''}`} key={side} type="button" aria-pressed={selectedSide===side} aria-label={`Show ${side} label for ${p.size}`} onClick={()=>setProductSides(current=>({...current,[p.id]:side}))}><span className="product-thumbnail-label">{side}</span><img src={productImage(p,side)} alt="" /></button>)}</div><span className="visual-caption"><strong>{p.size.split(' · ')[0]}</strong><small>{p.size.split(' · ')[1]}</small></span></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.size}</p></div>{p.price>0&&<strong className="product-price">₹{p.price}</strong>}</div><p className="product-note">{p.note}</p>{p.price>0?<button className="add-button" onClick={()=>add(p.id)}>{cart[p.id]?'Add another':'Add to bag'} <Plus size={16}/></button>:<button className="add-button outline" onClick={()=>scroll('contact')}>Request business pricing <ArrowUpRight size={16}/></button>}</article>})}</div><div className="format-roadmap"><div className="format-roadmap-heading"><div><div className="eyebrow">MORE WAYS TO SERVE</div><h3>Additional formats in consideration</h3></div><span>Concept range · not currently offered</span></div><div className="format-roadmap-grid"><article className="format-preview"><div className="format-preview-image"><Pack kind="pack100"/></div><div><b>100 g Pouch</b><small>Additional retail size concept</small></div><span className="format-status">Planned format</span></article><article className="format-preview"><div className="format-preview-image tub-preview"><Pack kind="tub5"/></div><div><b>5 KG Food-Service Tub</b><small>Bulk-service format concept</small></div><span className="format-status">Planned format</span></article></div></div><p className="concept-note">Product imagery is based on supplied packaging concepts. Product claims, pack specifications, pricing and commercial availability remain subject to confirmation.</p></section>
  <section className="story-section" id="story"><div className="story-art"><img className="story-artwork" src="/images/rooted-in-flavour-balanced-margins-v1.2.7.webp" width={900} height={872} alt="CHATKORA Rooted in Flavour — mint, chilli, herbs and coriander surrounding the central Made to Share emblem." /></div><div className="story-copy"><div className="eyebrow">A FAMILIAR FAVOURITE, REIMAGINED</div><h2>Good food brings us together.<br/><em>Great flavour makes it memorable.</em></h2><p>CHATKORA celebrates the chutney that has always had a place on the Indian table. Our ambition is simple: bring that unmistakable burst of flavour into a convenient, thoughtfully presented experience for homes and food businesses.</p><p>We are building the brand around a signature mint chutney and a love for food that feels generous, lively and full of character.</p><button className="text-link" onClick={()=>scroll('experience')}>Get to know our approach <ArrowRight size={16}/></button></div></section>
  <section className="experience section-wrap" id="experience"><div className="center-heading"><div className="eyebrow">THE CHATKORA EXPERIENCE</div><h2>Made to meet the<br/><em>moment on your plate.</em></h2><p>A bright, versatile accompaniment for the dishes and occasions you love.</p></div><div className="occasion-grid"><div className="occasion occasion-snacks"><span>01 / EVERYDAY</span><b>Snack time,<br/>sorted.</b><small>Give your favourite bites a lively companion.</small></div><div className="occasion occasion-meals"><span>02 / AT THE TABLE</span><b>Make meals<br/>memorable.</b><small>A flavourful side for shared meals.</small></div><div className="occasion occasion-service"><span>03 / FOOD SERVICE</span><b>Ready for<br/>your menu.</b><small>Convenient serving formats for your business.</small></div></div></section>
  <section className="b2b-section" id="b2b"><div className="b2b-inner"><div><div className="eyebrow light">FOR RESTAURANTS, HOTELS & CATERERS</div><h2>Good flavour.<br/><em>Business-ready.</em></h2><p>Bring CHATKORA to your menu, takeaway counter or next event. Talk to us about single-serve packs, bulk formats and supply requirements.</p><button className="button button-cream" onClick={()=>scroll('contact')}>Start a Business Enquiry <ArrowUpRight size={17}/></button></div><div className="b2b-pack-stack"><div className="b2b-real-pack"><Pack kind="sachet"/></div><div className="b2b-real-pack second"><Pack kind="tub5"/></div><div className="b2b-callout"><span>FOR YOUR</span><b>FOOD<br/>BUSINESS</b></div></div></div></section>
  <section className="closing section-wrap"><div className="closing-mark">✦</div><div className="eyebrow">LET'S MAKE EVERY BITE COUNT</div><h2>Ready for a little<br/><em>more CHATKORA?</em></h2><button className="button button-dark" onClick={()=>scroll('shop')}>Find Your Flavour <ArrowRight size={17}/></button></section>
  <section className="contact-section section-wrap" id="contact">
   <div className="contact-intro"><div className="eyebrow">LET'S START A CONVERSATION</div><h2>Good things begin<br/><em>with a little hello.</em></h2><p>Whether you are exploring CHATKORA for your home, restaurant, hotel or next event, tell us what you have in mind.</p><div className="contact-detail"><span className="contact-detail-mark"><img src="/brand/chatkora-three-leaf-clean.webp" width={900} height={487} alt="" aria-hidden="true" /></span><span><b>CHATKORA</b><small>Flavour That Brings Food Alive.</small></span></div></div>
   <div className="contact-panel">{contactSent?<div className="contact-success"><span><Check size={22}/></span><h3>Thank you for reaching out.</h3><p>Your details have been captured in this demo interface. The form is not yet connected to an enquiry service.</p><button className="button button-dark" type="button" onClick={()=>setContactSent(false)}>Send another enquiry</button></div>:<><div className="contact-panel-heading"><div><span className="eyebrow">CONTACT FORM</span><h3>How can we help?</h3></div><span className="contact-required">* Required</span></div><form className="contact-form" onSubmit={e=>{e.preventDefault();setContactSent(true)}}>
    <div className="contact-form-grid"><label><span className="contact-field-label">Full name <em>*</em></span><input required name="name" autoComplete="name" placeholder="Your name"/></label><label><span className="contact-field-label">Email address <em>*</em></span><input required name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label><label><span className="contact-field-label">Phone number <small>(Optional)</small></span><input name="phone" type="tel" autoComplete="tel" placeholder="+91"/></label><label><span className="contact-field-label">I'm enquiring as <em>*</em></span><select required name="enquiryType" defaultValue=""><option value="" disabled>Select an option</option><option>Home / Personal</option><option>Restaurant / Café</option><option>Hotel / Hospitality</option><option>Caterer / Event organiser</option><option>Retailer / Distributor</option><option>Other Business</option></select></label></div>
    <label><span className="contact-field-label">Subject <small>(Optional)</small></span><input name="subject" placeholder="What would you like to know?"/></label><label><span className="contact-field-label">Your message <em>*</em></span><textarea required name="message" rows={4} placeholder="Share a little about what you are looking for..."/></label><div className="contact-form-actions"><small>We’ll use these details only to respond to your enquiry.</small><button className="button button-dark" type="submit">Send Enquiry <ArrowRight size={16}/></button></div><p className="contact-demo-note">Demo form — submission is not transmitted or stored yet.</p>
   </form></>}</div>
  </section>
  <footer><div className="footer-top"><div className="footer-brand"><div className="footer-brand-lockup"><img src="/brand/chatkora-approved-logo-reference.webp" alt="CHATKORA — Flavour That Brings Food Alive."/></div></div><div><b>Explore</b><a href="#shop">Shop</a><a href="#story">Our Story</a><a href="#experience">The Experience</a></div><div><b>Business</b><a href="#b2b">Wholesale & Food Service</a><a href="#contact" onClick={e=>{e.preventDefault();scroll('contact')}}>Request A Quotation</a></div><div><b>Connect</b><a href="mailto:customercare@chatkora.in">customercare@chatkora.in</a><span className="footer-phone-row"><a href="tel:+919867565124">+91 9867565124</a><a className="footer-whatsapp-link" href="https://wa.me/919867565124" target="_blank" rel="noopener noreferrer" aria-label="Chat with CHATKORA on WhatsApp" title="Chat on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.38L3.3 28.8l6.58-1.73A12.78 12.78 0 1 0 16.02 3.2Zm0 23.25c-2 0-3.95-.54-5.66-1.57l-.4-.24-3.9 1.03 1.04-3.8-.26-.4a10.52 10.52 0 1 1 9.18 4.98Zm5.78-7.88c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.84-1.6-1.88-1.79-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.62-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.21 2.3 3.52 5.58 4.94.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z"/></svg></a></span><div className="footer-socials" role="group" aria-label="Social media"><span role="img" aria-label="Instagram"><Instagram size={19}/></span><span role="img" aria-label="Facebook"><Facebook size={19}/></span><span role="img" aria-label="YouTube"><Youtube size={20}/></span><span role="img" aria-label="LinkedIn"><Linkedin size={19}/></span><span className="footer-x-icon" role="img" aria-label="X">𝕏</span></div></div></div><div className="footer-bottom"><span>© 2026 CHATKORA. All Rights Reserved.</span><span className="footer-policy-links"><a href="/privacy">Privacy</a><span aria-hidden="true">·</span><a href="/terms">Terms</a><span aria-hidden="true">·</span><a href="/shipping-returns">Shipping &amp; Returns</a></span></div></footer>
  {imagePreview&&<div role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setImagePreview(null)}} style={{position:'fixed',inset:0,zIndex:100,background:'rgba(5,25,15,.84)',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px'}}><section role="dialog" aria-modal="true" aria-label={`${imagePreview.product.size} ${imagePreview.side} image preview`} style={{position:'relative',width:'min(760px,100%)',height:'min(90vh,100%)',background:'#fffdf5',borderRadius:8,boxShadow:'0 24px 70px rgba(0,0,0,.38)',display:'flex',flexDirection:'column',overflow:'hidden'}}><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:'14px 18px',borderBottom:'1px solid #e8e5d8',color:'#075d2a'}}><div><b style={{display:'block',fontFamily:'Georgia,serif',fontSize:17,textTransform:'capitalize'}}>{imagePreview.product.name}</b><span style={{fontSize:12,color:'#69776d'}}>{imagePreview.product.size} · {imagePreview.side==='front'?'Front':'Back'} label</span></div><button type="button" aria-label="Close image preview" onClick={()=>setImagePreview(null)} style={{flex:'0 0 auto',width:38,height:38,border:0,borderRadius:'50%',background:'#edf1e8',color:'#075d2a',fontSize:27,lineHeight:1,cursor:'pointer'}}>×</button></div><div style={{flex:1,minHeight:0,padding:14,overflowY:'auto',overflowX:'hidden'}}><img src={productImage(imagePreview.product,imagePreview.side)} alt={`CHATKORA ${imagePreview.product.size} ${imagePreview.side} label`} style={{display:'block',maxWidth:'100%',width:'auto',height:'auto',maxHeight:'none',objectFit:'contain',margin:'0 auto'}}/></div><div style={{display:'flex',justifyContent:'center',gap:8,padding:'10px 16px 14px',borderTop:'1px solid #e8e5d8'}}>{(['front','back'] as const).map(side=><button key={side} type="button" aria-pressed={imagePreview.side===side} onClick={()=>setImagePreview(current=>current?{...current,side}:current)} style={{border:imagePreview.side===side?'1px solid #c9a44d':'1px solid #d8ddcf',borderRadius:3,padding:'7px 14px',background:imagePreview.side===side?'#edf1e8':'#fff',color:'#075d2a',fontSize:11,fontWeight:700,cursor:'pointer'}}>{side==='front'?'Front':'Back'}</button>)}</div></section></div>}
  {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="drawer"><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h3>Shopping bag ({count})</h3></div><button className="icon-button" onClick={()=>setCartOpen(false)}><X/></button></div>{count===0?<div className="empty-cart"><ShoppingBag size={32}/><b>Your bag is waiting.</b><p>Add a little flavour to it.</p><button className="button button-dark" onClick={()=>{setCartOpen(false);scroll('shop')}}>Explore products</button></div>:<><div className="cart-lines">{products.filter(p=>cart[p.id]>0).map(p=><div className="cart-line" key={p.id}><div className="cart-thumb"><Pack kind={p.kind}/></div><div className="cart-line-info"><b>{p.name}</b><small>{p.size}</small><strong>₹{p.price}</strong><div className="quantity"><button onClick={()=>change(p.id,-1)}><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)}><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><span>Subtotal</span><b>₹{total}</b></div><p className="mock-warning">Checkout is not connected in this prototype. Prices and products are illustrative.</p><button className="button button-dark full" onClick={()=>alert('Checkout is a prototype placeholder. Payment and order services will be integrated after design approval.')}>Continue to checkout <ArrowRight size={16}/></button></>}</aside></div>}

 </main>
}
