"use client";
import Image from "next/image";
import {preload} from "react-dom";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {ArrowRight,ArrowUpRight,X,Phone,MapPin,MessageCircle,Plus} from "lucide-react";
import hero from "@/lib/hero.json";
import {Header} from "./header";
import {Label} from "./brand";
import {Location} from "./location";
import {business,photos,categories,whatsapp,type Photo} from "@/lib/content";

import { furnitureOffers, offerEnquiry, productEnquiry } from "@/lib/offers";
import { CataloguePrice, budgetGroups, verifiedPackages, verifiedOffers } from "@/lib/catalogue";

const heroSizes = "(min-width: 1264px) 590px, (min-width: 900px) calc(51.2vw - 57px), (min-width: 600px) calc(100vw - 64px), (max-width: 359px) calc(100vw - 32px), calc(100vw - 40px)";
const heroSrcSet = Object.entries(hero.variants).map(([width,url]) => url+" "+width+"w").join(", ");

function PhotoFrame({photo,className="",priority=false,sizes=heroSizes}:{photo:Photo;className?:string;priority?:boolean;sizes?:string}) {
  if (priority) {
    preload(hero.variants["750"], {as:"image", type:"image/avif", imageSrcSet:heroSrcSet, imageSizes:sizes, fetchPriority:"high"});
  }
  const image = <Image src={"/images/"+photo.id+".webp"} alt={photo.alt} fill sizes={sizes}
    {...(priority ? {loading:"eager" as const, fetchPriority:"high" as const, placeholder:"blur" as const, blurDataURL:hero.blur} : {})}/>;
  return <div className={"photo "+className}>{priority
    ? <picture><source type="image/avif" srcSet={heroSrcSet} sizes={sizes}/>{image}</picture>
    : image}</div>;
}
const filters=["All",...categories];
const offerPhoto = photos.find(photo => photo.id === furnitureOffers.photoId) ?? photos[0];
export default function Site({about,philosophy,process,footer}:{about:React.ReactNode;philosophy:React.ReactNode;process:React.ReactNode;footer:React.ReactNode}){
const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
const [filter,setFilter]=useState("All"),[active,setActive]=useState<Photo|null>(null);
const swipeStart = useRef<{ x: number; y: number } | null>(null);
const galleryPhotos = photos.filter(photo => filter === "All" || photo.category === filter);
function moveGallery(step: number) {
  if (!active) return;
  const index = galleryPhotos.indexOf(active);
  setActive(galleryPhotos[(index + step + galleryPhotos.length) % galleryPhotos.length]);
}
const [service,setService]=useState(""),[formError,setFormError]=useState("");
useEffect(() => {
  const container = root.current;
  if (!container || !("IntersectionObserver" in window)) return;
  const pending = new Set(container.querySelectorAll<HTMLElement>("[data-reveal]"));
  function reveal(el: HTMLElement) {
    if (document.hidden || !pending.delete(el)) return;
    el.classList.add("reveal-enter");
    observer.unobserve(el);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) reveal(entry.target as HTMLElement);
  });
  pending.forEach(el => observer.observe(el));
  function resume() {
    if (document.hidden) return;
    pending.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) reveal(el);
    });
  }
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);
  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", resume);
    window.removeEventListener("pageshow", resume);
  };
}, []);
// The contact, map and footer already offer direct actions. Reserve their tap area.
useEffect(() => {
  const container = root.current;
  if (!container || !("IntersectionObserver" in window)) return;
  const visible = new Set<Element>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    container.classList.toggle("contact-actions-visible", visible.size > 0);
  });
  container.querySelectorAll("#contact,#location,footer").forEach(target => observer.observe(target));
  return () => observer.disconnect();
}, []);
useEffect(()=>{if(active && !dialog.current?.open)dialog.current?.showModal();},[active]);
function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get("name")||"").trim(),phone=String(data.get("phone")||"").trim(),digits=phone.replace(/\D/g,""),message=String(data.get("message")||"").trim();if(!name||!/^\+?[0-9 ()-]+$/.test(phone)||digits.length<10||digits.length>15||!service||!message){setFormError("Please enter your name, a valid phone number, a topic and a message.");return}setFormError("");window.location.assign(whatsapp("Hello Srishty Interiors, I would like to enquire.\n\nName: "+name+"\nPhone: "+phone+"\nInterested in: "+service+"\nMessage: "+message));}
return <div ref={root}>
<a className="skip" href="#main">Skip to content</a>
<Header/>
<main id="main">
<div className="offer-announcement"><a href={offerEnquiry}>{furnitureOffers.announcement} <ArrowUpRight size={15} aria-hidden="true"/></a></div>
<section id="home" className="shell hero"><div className="hero-copy"><div data-hero><Label>Furniture showroom · Kothamangalam</Label></div><h1 data-hero>Quality Furniture. Affordable Prices.</h1><p data-hero>Discover comfortable furniture ideas for everyday living. Share your budget and ask our local team for suitable options and current prices.</p><div data-hero className="actions"><a className="btn" href="#furniture">Explore Furniture <ArrowUpRight size={17}/></a><a className="btn secondary-btn" href={offerEnquiry}>Get Price on WhatsApp <ArrowRight size={16}/></a><a className="text-link" href="#offers">Discover Offers <ArrowRight size={16}/></a></div></div><div className="hero-visual" data-hero><PhotoFrame photo={photos[0]} priority className="hero-photo"/><p className="image-note">Dining furniture inspiration · confirm availability with us</p></div></section>
<div className="shell value-strip" aria-label="Our approach"><span>Furniture for everyday homes</span><span>Budget-friendly choices</span><span>Direct price enquiries</span></div>
<section id="furniture" className="section service-section"><div className="shell">
<div className="section-head" data-reveal><div><Label>Furniture collection</Label><h2>Explore furniture by category</h2></div><p>Browse furniture ideas by room. Ask our team to confirm available designs, materials and prices.</p></div>
<div className="category-strip">{categories.map(category => {const photo=photos.find(p=>p.category===category)!;return <a key={category} href="#gallery" onClick={()=>setFilter(category)}><PhotoFrame photo={photo} sizes="180px"/>{category}</a>})}</div>
<h2 className="featured-title">Furniture ideas for every home</h2><p className="catalogue-note">Reference photographs for design inspiration, not confirmed inventory. Ask us for actual product photos, measurements and availability.</p><div className="services-grid">{photos.slice(0,6).map(p=><article key={p.id} data-reveal><PhotoFrame photo={p} sizes="(min-width:1100px) 270px, (min-width:600px) 30vw, 45vw"/><div className="product-copy"><Label>{p.category}</Label><h3>{p.title}</h3><p>{p.desc}</p><strong className="product-price">{CataloguePrice(p.id)}</strong><button className="detail-button" type="button" onClick={()=>{setFilter("All");setActive(p);}}>View Details</button><a className="product-cta" href={productEnquiry(p.title)}>Enquire for Best Price <ArrowUpRight size={15}/></a></div></article>)}</div><a className="text-link" href="#gallery">Browse all furniture ideas <ArrowRight size={16}/></a></div></section>
<section id="offers" className="furniture-offers section" aria-labelledby="offers-heading">
  <div className="shell offers-layout">
    <div><PhotoFrame photo={offerPhoto} className="offer-photo" sizes="(min-width: 900px) 50vw, 92vw"/><p className="image-note">Reference image · enquire for available products</p></div>
    <div className="offer-copy" data-reveal>
      <h2 id="offers-heading">{furnitureOffers.heading}</h2>
      <p>{furnitureOffers.introduction}</p>
      <div className="actions">
        <a className="btn offer-button" href={offerEnquiry}>Ask About Offers <ArrowUpRight size={17} aria-hidden="true"/></a>
        <a className="offer-link" href="#furniture">View Collection</a>
      </div>
    </div>
  </div>
  {verifiedOffers.length > 0 && <div className="shell sales-grid">{verifiedOffers.map(o=><article key={o.id}><h3>{o.name}</h3><p>{CataloguePrice(o.id)}</p><a className="btn" href={productEnquiry(o.name)}>Ask about this offer</a></article>)}</div>}
</section>
{budgetGroups.length > 0 && <section className="shell section"><h2>Shop by budget</h2><div className="sales-grid">{budgetGroups.map(group=><article key={group.limit}><h3>{group.label}</h3>{group.products.map(p=><p key={p.id}><a href={productEnquiry(p.name)}>{p.name} — {CataloguePrice(p.id)}</a></p>)}</article>)}</div></section>}
<section className="shell section package-section"><Label>Planning a new home?</Label><h2>Make your furniture budget go further</h2><p>Tell us which rooms you need to furnish and your total budget. Ask whether a suitable furniture combination or package is available.</p>{verifiedPackages.length > 0 && <div className="sales-grid">{verifiedPackages.map(p=><article key={p.id}><h3>{p.name}</h3><p>{p.includes.join(", ")}</p><p>{CataloguePrice(p.id)}</p></article>)}</div>}<a className="btn" href={whatsapp("Hello Srishty Interiors, I am furnishing my home. Could you share suitable furniture combinations or packages and prices for my budget?")}>Discuss my furniture budget</a></section>
<section id="interiors" className="shell section"><Label>Interior design</Label><h2>Practical interiors for your home and budget</h2><p>Share your room measurements, reference photos and budget. Ask our team about available interior and customized furniture options. We will confirm the scope before you decide.</p><a className="text-link" href={whatsapp("Hello Srishty Interiors, I would like to discuss interior design for my home.")}>Discuss your interiors ↗</a></section>
<section id="gallery" className="shell section gallery"><div className="section-head" data-reveal><div><Label>Furniture gallery</Label><h2>A closer look</h2></div><p>Explore reference designs by category. These are inspiration images, not verified products or completed client projects.</p></div><div className="filters" aria-label="Gallery categories">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="gallery-grid" data-reveal>{galleryPhotos.map(p=><button className="gallery-item" key={p.id} type="button" onClick={()=>setActive(p)} aria-label={"View "+p.title}><PhotoFrame photo={p} sizes="(min-width: 1264px) 384px, (min-width: 900px) calc(33.33vw - 38px), (min-width: 600px) calc(50vw - 38px), calc(50vw - 24px)"/><span className="gallery-caption"><span>{p.title}<small>{p.category}</small></span><Plus size={18}/></span></button>)}</div></section>
<dialog ref={dialog} className="lightbox" aria-label="Furniture image viewer" onClose={() => setActive(null)}
  onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
  onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveGallery(event.key === "ArrowLeft" ? -1 : 1);
    }
  }}>
  {active && <div className="lightbox-inner">
    <button type="button" autoFocus aria-label="Close image" className="close-image" onClick={() => dialog.current?.close()}><X/></button>
    <div className="gallery-swipe" onTouchStart={event => {
      const touch = event.touches[0];
      swipeStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    }} onTouchCancel={() => { swipeStart.current = null; }} onTouchEnd={event => {
      const start = swipeStart.current;
      swipeStart.current = null;
      if (!start) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) moveGallery(dx < 0 ? 1 : -1);
    }}>
      <PhotoFrame photo={active} sizes="90vw"/>
    </div>
    <p aria-live="polite">{active.title} · {active.category}</p><p>{active.desc} Reference design; confirm price, materials and availability.</p>
    <div className="viewer-controls">
      <button type="button" onClick={() => moveGallery(-1)}>Previous</button>
      <a href={productEnquiry(active.title)}>Enquire on WhatsApp</a>
      <button type="button" onClick={() => moveGallery(1)}>Next</button>
    </div>
  </div>}
</dialog>
{about}
{philosophy}
{process}
<section id="contact" className="contact section"><div className="shell contact-grid"><div data-reveal><Label>Get in touch</Label><h2>Find furniture that fits your budget</h2><p>Tell us the furniture you need and the budget you have in mind. Contact us for current prices, available options and visiting details.</p><div className="contact-links"><a href={"tel:"+business.tel}><Phone size={20}/><span><small>Call Now</small>{business.phone}</span><ArrowUpRight size={17}/></a><a href={offerEnquiry}><MessageCircle size={20}/><span><small>Chat with us</small>WhatsApp enquiry</span><ArrowUpRight size={17}/></a><a href={business.maps} target="_blank" rel="noreferrer"><MapPin size={20}/><span><small>Find us in Kottapady</small>{business.address}</span><ArrowUpRight size={17}/></a></div></div><form onSubmit={submit} className="enquiry" data-reveal><h3>Tell us about your project</h3><label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Full name"/></label><label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} placeholder="+91"/></label><label>Interested in<select value={service} onChange={e=>setService(e.target.value)} required><option value="">Select a topic</option>{categories.map(c=><option key={c}>{c}</option>)}<option>Complete interior discussion</option><option>Other enquiry</option></select></label><label>Tell us a little more<textarea name="message" required rows={4} maxLength={1500} placeholder="What are you planning?"/></label>{formError&&<p role="alert" className="error">{formError}</p>}<button className="btn" type="submit">Send via WhatsApp <ArrowUpRight size={18}/></button><small>Your details will be used to compose a message in WhatsApp. Nothing is stored on this website.</small></form></div></section>
<Location/>
</main>
{footer}<a className="floating" aria-label="Chat with Srishty Interiors on WhatsApp" href={offerEnquiry}><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><path d="M20.9 11.6a9 9 0 0 1-13.3 8L3 21l1.4-4.5a9 9 0 1 1 16.5-4.9Z"/><path fill="currentColor" stroke="none" d="M8.1 6.9c-.5 0-1.3.8-1.3 2 0 2.3 3.6 6.5 7.4 7.4 1.4.3 2.7-.5 2.8-1.7.1-.4 0-.5-.3-.7l-2-1c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.2-.6.1-1.6-.7-3-2-3.8-3.5-.1-.2 0-.4.1-.5l.7-.9c.1-.2.1-.4 0-.6l-.9-2c-.1-.2-.3-.3-.6-.3Z"/></svg></a>
</div>}
