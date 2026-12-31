'use client';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Leaf, Menu, Minus, Plus, ShoppingBag, X, Truck, ShieldCheck, Sparkles, Utensils, PackageCheck, BookOpen, BriefcaseBusiness } from 'lucide-react';

type PackKind = 'jar'|'pouch'|'sachet'|'pack100'|'tub5';
type Product = { id: string; name: string; size: string; price: number; note: string; tag: string; kind: PackKind };
const products: Product[] = [
  { id:'jar', name:'Signature Mint Chutney', size:'250 g · Glass jar', price:249, note:'A premium table companion for everyday meals.', tag:'Coming soon', kind:'jar' },
  { id:'pouch', name:'Signature Mint Chutney', size:'200 g · Resealable pouch', price:179, note:'An easy, everyday format made for the fridge.', tag:'Everyday favourite', kind:'pouch' },
  { id:'sachet', name:'Food-service sachets', size:'15 g · Single serve', price:0, note:'Convenient portions for restaurants and takeaway.', tag:'For business', kind:'sachet' },
];
function Pack({kind}:{kind:PackKind}) {
 const assets:Record<PackKind,{src:string;alt:string}> = {
  jar:{src:'/products/chatkora-250g-glass-jar.webp',alt:'CHATKORA Mint Chutney 250 g glass jar'},
  pouch:{src:'/products/chatkora-200g-pouch.webp',alt:'CHATKORA Mint Chutney 200 g retail pouch'},
  sachet:{src:'/products/chatkora-15g-sachet.webp',alt:'CHATKORA Mint Chutney 15 g single-serving sachet'},
  pack100:{src:'/products/chatkora-100g-pack.webp',alt:'CHATKORA Mint Chutney 100 g pouch format concept'},
  tub5:{src:'/products/chatkora-5kg-foodservice-tub.webp',alt:'CHATKORA Mint Chutney 5 kg food-service tub format concept'}
 };
 const asset=assets[kind];
 return <div className={`pack pack-${kind}`}><img className="pack-photo" src={asset.src} alt={asset.alt}/></div>;
}
export default function Home(){
 const [cart,setCart]=useState<Record<string,number>>({}); const [cartOpen,setCartOpen]=useState(false); const [menuOpen,setMenuOpen]=useState(false); const [b2bOpen,setB2bOpen]=useState(false); const [sent,setSent]=useState(false); const [activeNav,setActiveNav]=useState(''); const [heroSlide,setHeroSlide]=useState(0);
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
  const rotationId=window.setInterval(()=>{
   setHeroSlide(currentSlide=>(currentSlide+1)%3);
  },2000);
  return ()=>window.clearInterval(rotationId);
 },[]);
 const count=Object.values(cart).reduce((a,b)=>a+b,0); const total=useMemo(()=>products.reduce((s,p)=>s+(cart[p.id]||0)*p.price,0),[cart]);
 const add=(id:string)=>setCart(v=>({...v,[id]:(v[id]||0)+1})); const change=(id:string,delta:number)=>setCart(v=>({...v,[id]:Math.max(0,(v[id]||0)+delta)}));
 const scroll=(id:string)=>{setActiveNav(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenuOpen(false)};
 return <main>
  <div className="announcement"><span>Made for the moments that deserve more flavour.</span><a href="#b2b" onClick={e=>{e.preventDefault();scroll('b2b')}}>Food-service & bulk enquiries <ArrowUpRight size={13}/></a></div>
  <header className="site-header"><button className="mobile-menu" aria-label="Open menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button><a className="brand" href="#top" aria-label="CHATKORA home"><img src="/brand/chatkora-approved-logo-reference.png" alt="CHATKORA — Flavour That Brings Food Alive."/></a><nav className={menuOpen?'nav nav-open':'nav'} aria-label="Main navigation"><a className={`nav-link ${activeNav==='shop'?'active':''}`} aria-current={activeNav==='shop'?'location':undefined} href="#shop" onClick={e=>{e.preventDefault();scroll('shop')}}><ShoppingBag className="nav-icon" aria-hidden="true"/><span>Shop</span></a><a className={`nav-link ${activeNav==='story'?'active':''}`} aria-current={activeNav==='story'?'location':undefined} href="#story" onClick={e=>{e.preventDefault();scroll('story')}}><BookOpen className="nav-icon" aria-hidden="true"/><span>Our Story</span></a><a className={`nav-link ${activeNav==='experience'?'active':''}`} aria-current={activeNav==='experience'?'location':undefined} href="#experience" onClick={e=>{e.preventDefault();scroll('experience')}}><Sparkles className="nav-icon" aria-hidden="true"/><span>The <span className="nav-brand-word">CHATKORA</span> Experience</span></a><a className={`nav-link ${activeNav==='b2b'?'active':''}`} aria-current={activeNav==='b2b'?'location':undefined} href="#b2b" onClick={e=>{e.preventDefault();scroll('b2b')}}><BriefcaseBusiness className="nav-icon" aria-hidden="true"/><span>For Business</span></a></nav><div className="header-actions"><button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>Bag</span><b>{count}</b></button></div></header>
  <section className="hero hero-modern" id="top">
   <div className="hero-copy hero-modern-copy">
    <div className="hero-kicker"><span className="kicker-dot"/> THE SIGNATURE MINT CHUTNEY <span className="kicker-rule"/></div>
    <h1>A little dip.<br/><em>A lot of delight.</em></h1>
    <p>Meet the vibrant sidekick your favourite foods have been waiting for. CHATKORA brings a lively mint-chutney moment to snacks, meals and menus.</p>
    <div className="hero-actions"><button className="button button-dark" onClick={()=>scroll('shop')}>Discover the range <ArrowRight size={17}/></button><button className="text-link" onClick={()=>scroll('story')}>The story behind the flavour <ArrowUpRight size={16}/></button></div>
    <div className="hero-highlights"><span><i><Leaf size={15}/></i><b>Mint-led flavour</b></span><span><i><Utensils size={15}/></i><b>Made for every table</b></span></div>
   </div>
   <div className="hero-art hero-modern-art">
    <div className="hero-stage-glow"/><div className="stage-ring stage-ring-one"/><div className="stage-ring stage-ring-two"/>
    <div className="hero-stage-topline"><span>MEET YOUR NEW TABLE FAVOURITE</span><span>CHATKORA®</span></div>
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

    <div className="hero-stage-footer"><span className="stage-flourish">✳</span><b>One signature flavour.</b><span>Three ways to enjoy.</span><span className="stage-flourish">✳</span></div>
   </div>
  </section>
  <section className="trust-strip"><div><Leaf/><span>Big flavour, everyday joy</span></div><div><Sparkles/><span>Inspired by Indian kitchens</span></div><div><Utensils/><span>At home or on the menu</span></div><div><PackageCheck/><span>Thoughtful pack formats</span></div></section>
  <section className="shop-section section-wrap" id="shop"><div className="section-heading"><div><div className="eyebrow">THE FLAVOUR LINE-UP</div><h2>One signature flavour.<br/><em>Formats for every table.</em></h2></div><p>Explore our planned retail and food-service formats. Product details and commercial availability will be confirmed before launch.</p></div><div className="product-grid">{products.map(p=><article className="product-card" key={p.id}><div className={`product-visual visual-${p.kind}`}><span className="product-tag">{p.tag}</span><Pack kind={p.kind}/><span className="visual-caption">CHATKORA · SIGNATURE</span></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.size}</p></div>{p.price>0?<strong>₹{p.price}</strong>:<strong className="enquire-price">Enquire</strong>}</div><p className="product-note">{p.note}</p>{p.price>0?<button className="add-button" onClick={()=>add(p.id)}>{cart[p.id]?'Add another':'Add to bag'} <Plus size={16}/></button>:<button className="add-button outline" onClick={()=>setB2bOpen(true)}>Request business pricing <ArrowUpRight size={16}/></button>}</article>)}</div><div className="format-roadmap"><div className="format-roadmap-heading"><div><div className="eyebrow">MORE WAYS TO SERVE</div><h3>Additional formats in consideration</h3></div><span>Concept range · not currently offered</span></div><div className="format-roadmap-grid"><article className="format-preview"><div className="format-preview-image"><Pack kind="pack100"/></div><div><b>100 g pouch</b><small>Additional retail size concept</small></div><span className="format-status">Planned format</span></article><article className="format-preview"><div className="format-preview-image tub-preview"><Pack kind="tub5"/></div><div><b>5 kg food-service tub</b><small>Bulk-service format concept</small></div><span className="format-status">Planned format</span></article></div></div><p className="concept-note">Product imagery is based on supplied packaging concepts. Product claims, pack specifications, pricing and commercial availability remain subject to confirmation.</p></section>
  <section className="story-section" id="story"><div className="story-art"><img className="story-artwork" src="/images/rooted-in-flavour-balanced-margins-v1.2.7.webp" alt="CHATKORA Rooted in Flavour — mint, chilli, herbs and coriander surrounding the central Made to Share emblem." /></div><div className="story-copy"><div className="eyebrow">A FAMILIAR FAVOURITE, REIMAGINED</div><h2>Good food brings us together.<br/><em>Great flavour makes it memorable.</em></h2><p>CHATKORA celebrates the chutney that has always had a place on the Indian table. Our ambition is simple: bring that unmistakable burst of flavour into a convenient, thoughtfully presented experience for homes and food businesses.</p><p>We are building the brand around a signature mint chutney and a love for food that feels generous, lively and full of character.</p><button className="text-link" onClick={()=>scroll('experience')}>Get to know our approach <ArrowRight size={16}/></button></div></section>
  <section className="experience section-wrap" id="experience"><div className="center-heading"><div className="eyebrow">THE CHATKORA EXPERIENCE</div><h2>Made to meet the<br/><em>moment on your plate.</em></h2><p>A bright, versatile accompaniment for the dishes and occasions you love.</p></div><div className="occasion-grid"><div className="occasion occasion-snacks"><span>01 / EVERYDAY</span><b>Snack time,<br/>sorted.</b><small>Give your favourite bites a lively companion.</small></div><div className="occasion occasion-meals"><span>02 / AT THE TABLE</span><b>Make meals<br/>memorable.</b><small>A flavourful side for shared meals.</small></div><div className="occasion occasion-service"><span>03 / FOOD SERVICE</span><b>Ready for<br/>your menu.</b><small>Convenient serving formats for your business.</small></div></div></section>
  <section className="b2b-section" id="b2b"><div className="b2b-inner"><div><div className="eyebrow light">FOR RESTAURANTS, HOTELS & CATERERS</div><h2>Good flavour.<br/><em>Business-ready.</em></h2><p>Bring CHATKORA to your menu, takeaway counter or next event. Talk to us about single-serve packs, bulk formats and supply requirements.</p><button className="button button-cream" onClick={()=>setB2bOpen(true)}>Start a business enquiry <ArrowUpRight size={17}/></button></div><div className="b2b-pack-stack"><div className="b2b-real-pack"><Pack kind="sachet"/></div><div className="b2b-real-pack second"><Pack kind="tub5"/></div><div className="b2b-callout"><span>FOR YOUR</span><b>FOOD<br/>BUSINESS</b></div></div></div></section>
  <section className="closing section-wrap"><div className="closing-mark">✦</div><div className="eyebrow">LET'S MAKE EVERY BITE COUNT</div><h2>Ready for a little<br/><em>more CHATKORA?</em></h2><button className="button button-dark" onClick={()=>scroll('shop')}>Find your flavour <ArrowRight size={17}/></button></section>
  <footer><div className="footer-top"><div className="footer-brand"><img src="/brand/chatkora-approved-logo-reference.png" alt="CHATKORA — Flavour That Brings Food Alive."/></div><div><b>Explore</b><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#experience">The experience</a></div><div><b>Business</b><a href="#b2b">Wholesale & food service</a><a href="#b2b" onClick={e=>{e.preventDefault();setB2bOpen(true)}}>Request a quotation</a></div><div><b>Connect</b><a href="mailto:hello@chatkora.in">hello@chatkora.in</a><span>Instagram · Facebook</span></div></div><div className="footer-bottom"><span>© 2026 CHATKORA. All rights reserved.</span><span>Privacy · Terms · Shipping & Returns</span><span>Storefront concept v0.9</span></div></footer>
  {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="drawer"><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h3>Shopping bag ({count})</h3></div><button className="icon-button" onClick={()=>setCartOpen(false)}><X/></button></div>{count===0?<div className="empty-cart"><ShoppingBag size={32}/><b>Your bag is waiting.</b><p>Add a little flavour to it.</p><button className="button button-dark" onClick={()=>{setCartOpen(false);scroll('shop')}}>Explore products</button></div>:<><div className="cart-lines">{products.filter(p=>cart[p.id]>0).map(p=><div className="cart-line" key={p.id}><div className="cart-thumb"><Pack kind={p.kind}/></div><div className="cart-line-info"><b>{p.name}</b><small>{p.size}</small><strong>₹{p.price}</strong><div className="quantity"><button onClick={()=>change(p.id,-1)}><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)}><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><span>Subtotal</span><b>₹{total}</b></div><p className="mock-warning">Checkout is not connected in this prototype. Prices and products are illustrative.</p><button className="button button-dark full" onClick={()=>alert('Checkout is a prototype placeholder. Payment and order services will be integrated after design approval.')}>Continue to checkout <ArrowRight size={16}/></button></>}</aside></div>}
  {b2bOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget){setB2bOpen(false);setSent(false)}}}><div className="modal"><button className="icon-button modal-close" onClick={()=>{setB2bOpen(false);setSent(false)}}><X/></button>{sent?<div className="success-state"><div className="success-icon"><Check/></div><h3>Thank you for your interest.</h3><p>This is a prototype form. No enquiry has been sent. We will connect a secure enquiry service in a later phase.</p><button className="button button-dark" onClick={()=>{setB2bOpen(false);setSent(false)}}>Close</button></div>:<><div className="eyebrow">LET'S TALK BUSINESS</div><h3>Bring CHATKORA<br/><em>to your business.</em></h3><p>Tell us a little about your requirements and we'll shape the right conversation.</p><form onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Business / organisation<input required placeholder="Your business name"/></label><div className="form-row"><label>Your name<input required placeholder="Contact person"/></label><label>Phone number<input required type="tel" placeholder="+91"/></label></div><label>Business type<select defaultValue=""><option value="" disabled>Select business type</option><option>Restaurant / café</option><option>Hotel</option><option>Caterer / event organiser</option><option>Retailer / distributor</option><option>Other</option></select></label><label>What are you looking for?<textarea rows={3} placeholder="Estimated quantity, pack format, location or other requirements"/></label><button className="button button-dark full" type="submit">Submit enquiry <ArrowRight size={16}/></button><small className="form-disclaimer">Demo only — form submissions are not transmitted or stored.</small></form></>}</div></div>}
 </main>
}
