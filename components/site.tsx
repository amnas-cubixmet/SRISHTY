"use client";
import Image from "next/image";
import {preload} from "react-dom";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {ArrowRight,ArrowUpRight,X,Phone,MapPin,MessageCircle,Plus} from "lucide-react";
import hero from "@/lib/hero.json";
import {Header} from "./header";
import {Label} from "./brand";
import {Location} from "./location";
import {business,whatsapp,type Photo} from "@/lib/content";
import {translate,localizedPhotos,localizedWhatsApp,type Locale} from "@/lib/i18n";

import { furnitureOffers as originalOffers, offerEnquiry as originalOfferEnquiry, productEnquiry as originalProductEnquiry } from "@/lib/offers";

const startingPrices = [
  {en:"Cushioned wooden cot",ml:"കുഷ്യനുള്ള തടിക്കട്ടിൽ",price:10999},
  {en:"4-seater glass-top dining set",ml:"ഗ്ലാസ് ടോപ്പുള്ള 4 സീറ്റർ ഡൈനിംഗ് സെറ്റ്",price:16000},
  {en:"Hostel cot",ml:"ഹോസ്റ്റൽ കട്ടിൽ",price:3700},
  {en:"Single cot",ml:"സിംഗിൾ കട്ടിൽ",price:4500},
  {en:"Double cot",ml:"ഡബിൾ കട്ടിൽ",price:5500},
  {en:"Family cot",ml:"ഫാമിലി കട്ടിൽ",price:6500},
  {en:"King size cot",ml:"കിംഗ് സൈസ് കട്ടിൽ",price:7500},
  {en:"Teak wood sofa 1+1+3 set + tea table",ml:"തേക്കുതടി 1+1+3 സോഫ സെറ്റ് + ടീപോയ്",price:24999},
  {en:"Wooden cot (decorative panel design)",ml:"അലങ്കാര പാനൽ ഡിസൈനുള്ള തടിക്കട്ടിൽ",price:13999},
] as const;
const formatPrice = (price:number) => "₹"+price.toLocaleString("en-IN");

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
export default function Site({locale,about,philosophy,process,footer}:{locale:Locale;about:React.ReactNode;philosophy:React.ReactNode;process:React.ReactNode;footer:React.ReactNode}){
const t=(value:string)=>translate(locale,value);
const photos=localizedPhotos(locale),categories=[...new Set(photos.map(photo=>photo.category))],filters=["All",...categories];
const furnitureOffers={...originalOffers,announcement:t(originalOffers.announcement),heading:t(originalOffers.heading),introduction:t(originalOffers.introduction)};
const offerEnquiry=locale==="ml"?localizedWhatsApp(locale):originalOfferEnquiry;
const productEnquiry=(name:string)=>locale==="ml"?localizedWhatsApp(locale,name):originalProductEnquiry(name);
const offerPhoto=photos.find(photo=>photo.id===furnitureOffers.photoId)??photos[0];
const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
const [filter,setFilter]=useState("All"),[active,setActive]=useState<Photo|null>(null);
const swipeStart = useRef<{ x: number; y: number } | null>(null);
const galleryPhotos = photos.filter(photo => filter === "All" || photo.category === filter);
function moveGallery(step: number) {
  if (!active) return;
  const index = galleryPhotos.findIndex(p=>p.id===active.id);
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
function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get("name")||"").trim(),phone=String(data.get("phone")||"").trim(),digits=phone.replace(/\D/g,""),message=String(data.get("message")||"").trim();if(!name||!/^\+?[0-9 ()-]+$/.test(phone)||digits.length<10||digits.length>15||!service||!message){setFormError(t("Please enter your name, a valid phone number, a topic and a message."));return}setFormError("");window.location.assign(whatsapp(locale==="ml" ? "ഹലോ, സൃഷ്ടി ഇന്റീരിയേഴ്സ്. ഒരു അന്വേഷണം ഉണ്ട്.\n\nപേര്: "+name+"\nഫോൺ: "+phone+"\nവിഭാഗം: "+service+"\nസന്ദേശം: "+message : "Hello Srishty Interiors, I would like to enquire.\n\nName: "+name+"\nPhone: "+phone+"\nInterested in: "+service+"\nMessage: "+message));}
return <div ref={root}>
<a className="skip" href="#main">{t("Skip to content")}</a>
<Header locale={locale}/>
<main id="main">
<div className="offer-announcement"><a href={offerEnquiry}>{furnitureOffers.announcement} <ArrowUpRight size={15} aria-hidden="true"/></a></div>
<section id="home" className="shell hero"><div className="hero-copy"><div data-hero><Label>{t("Furniture showroom · Kothamangalam")}</Label></div><h1 data-hero>{t("Premium Furniture. Affordable Prices.")}</h1><p data-hero>{t("Explore dining sets, sofas and beds that fit your home and budget. Ask us about available offers.")}</p><div data-hero className="actions"><a className="btn" href="#furniture">{t("Explore Furniture")} <ArrowUpRight size={17}/></a><a className="text-link" href="#offers">{t("Discover Offers")} <ArrowRight size={16}/></a></div></div><div className="hero-visual" data-hero><PhotoFrame photo={photos[0]} priority className="hero-photo"/><p className="image-note">{t("Slatted dining set")}</p></div></section>
<section id="furniture" className="section service-section"><div className="shell">
<div className="section-head" data-reveal><div><Label>{t("Furniture collection")}</Label><h2>{t("Find your next piece")}</h2></div><p>{t("Choose a collection to explore its shapes, finishes and details.")}</p></div>
<div className="category-strip">{categories.map(category => {const photo=photos.find(p=>p.category===category)!;return <a key={category} href="#gallery" onClick={()=>setFilter(category)}><PhotoFrame photo={photo} sizes="180px"/>{category}</a>})}</div>
<h2 className="featured-title">{t("Featured furniture")}</h2><div className="services-grid">{photos.slice(0,6).map(p=><article key={p.id} data-reveal><PhotoFrame photo={p} sizes="(min-width:900px) 380px, (min-width:520px) 45vw, 92vw"/><Label>{p.category}</Label><h3>{p.title}</h3><p>{p.desc}</p><a className="text-link" href={productEnquiry(p.title)}>{t("Enquire for Best Price")} <ArrowUpRight size={16}/></a></article>)}</div>
<section id="product-prices" aria-labelledby="product-prices-heading" className="product-prices">
  <h2 id="product-prices-heading" className="featured-title">{locale==="ml"?"ഫർണിച്ചറുകളുടെ വില":"Product prices"}</h2>
  <ul className="price-grid">
    {startingPrices.map(item=>{
      const name=item[locale];
      return <li key={item.en} className="price-card">
        {item.price===24999 && <PhotoFrame photo={photos.find(p=>p.id==="furniture/cushioned-living-room-set")!} sizes="(min-width: 900px) 380px, 92vw"/>}
        <h3>{name}</h3>
        <p className="starting-price"><span>{locale==="ml"?"വില ആരംഭിക്കുന്നത്":"Starting from"}</span> <strong>{formatPrice(item.price)}</strong></p>
        <a className="text-link" href={productEnquiry(name)}>{t("Enquire on WhatsApp")} <ArrowUpRight size={16}/></a>
      </li>;
    })}
  </ul>
</section>
</div></section>
<section id="offers" className="furniture-offers section" aria-labelledby="offers-heading">
  <div className="shell offers-layout">
    <PhotoFrame photo={offerPhoto} className="offer-photo" sizes="(min-width: 900px) 50vw, 92vw"/>
    <div className="offer-copy" data-reveal>
      <h2 id="offers-heading">{furnitureOffers.heading}</h2>
      <p>{furnitureOffers.introduction}</p>
      <div className="actions">
        <a className="btn offer-button" href={offerEnquiry}>{t("Ask About Offers")} <ArrowUpRight size={17} aria-hidden="true"/></a>
        <a className="offer-link" href="#furniture">{t("View Collection")}</a>
      </div>
    </div>
  </div>
</section>
<section id="interiors" className="shell section"><Label>{t("Interior design")}</Label><h2>{t("Beautiful Interiors. Thoughtfully Designed.")}</h2><p>{t("Share your room measurements, a photograph and the furniture you want to keep. Discuss layout, finishes and a budget with Srishty Interiors.")}</p><a className="text-link" href={whatsapp(locale==="ml"?"ഹലോ, സൃഷ്ടി ഇന്റീരിയേഴ്സ്. എന്റെ വീടിന്റെ ഇന്റീരിയർ ഡിസൈൻ സംബന്ധിച്ച് ചർച്ച ചെയ്യാൻ താൽപര്യമുണ്ട്.":"Hello Srishty Interiors, I would like to discuss interior design for my home.")}>{t("Discuss your interiors ↗")}</a></section>
<section id="gallery" className="shell section gallery"><div className="section-head" data-reveal><div><Label>{t("Furniture gallery")}</Label><h2>{t("A closer look")}</h2></div><p>{t("Browse the photographs by collection. Open a piece to see its details.")}</p></div><div className="filters" aria-label={t("Gallery categories")}>{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{t(f)}</button>)}</div><div className="gallery-grid" data-reveal>{galleryPhotos.map(p=><button className="gallery-item" key={p.id} type="button" onClick={()=>setActive(p)} aria-label={locale==="ml"?p.title+" കാണാം":"View "+p.title}><PhotoFrame photo={p} sizes="(min-width: 1264px) 384px, (min-width: 900px) calc(33.33vw - 38px), (min-width: 600px) calc(50vw - 38px), calc(50vw - 24px)"/><span className="gallery-caption"><span>{p.title}<small>{p.category}</small></span><Plus size={18}/></span></button>)}</div></section>
<dialog ref={dialog} className="lightbox" aria-label={t("Furniture image viewer")} onClose={() => setActive(null)}
  onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
  onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveGallery(event.key === "ArrowLeft" ? -1 : 1);
    }
  }}>
  {active && <div className="lightbox-inner">
    <button type="button" autoFocus aria-label={t("Close image")} className="close-image" onClick={() => dialog.current?.close()}><X/></button>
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
    <p aria-live="polite">{active.title} · {active.category}</p>
    <div className="viewer-controls">
      <button type="button" onClick={() => moveGallery(-1)}>{t("Previous")}</button>
      <a href={productEnquiry(active.title)}>{t("Enquire on WhatsApp")}</a>
      <button type="button" onClick={() => moveGallery(1)}>{t("Next")}</button>
    </div>
  </div>}
</dialog>
{about}
{philosophy}
{process}
<section id="contact" className="contact section"><div className="shell contact-grid"><div data-reveal><Label>{t("Get in touch")}</Label><h2>{t("Let’s create something beautiful")}</h2><p>{t("Tell us what you have in mind. Start a conversation directly on WhatsApp or contact us by phone.")}</p><div className="contact-links"><a href={"tel:"+business.tel}><Phone size={20}/><span><small>{t("Call Now")}</small>{business.phone}</span><ArrowUpRight size={17}/></a><a href={offerEnquiry}><MessageCircle size={20}/><span><small>{t("Chat with us")}</small>{t("WhatsApp enquiry")}</span><ArrowUpRight size={17}/></a><a href={business.maps} target="_blank" rel="noreferrer"><MapPin size={20}/><span><small>{t("Find us in Kottapady")}</small>{t(business.address)}</span><ArrowUpRight size={17}/></a></div></div><form noValidate onSubmit={submit} className="enquiry" data-reveal><h3>{t("Tell us about your project")}</h3><label>{t("Your name")}<input name="name" autoComplete="name" required maxLength={100} placeholder={t("Full name")}/></label><label>{t("Phone number")}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} placeholder="+91"/></label><label>{t("Interested in")}<select value={service} onChange={e=>setService(e.target.value)} required><option value="">{t("Select a topic")}</option>{categories.map(c=><option key={c}>{c}</option>)}<option>{t("Complete interior discussion")}</option><option>{t("Other enquiry")}</option></select></label><label>{t("Tell us a little more")}<textarea name="message" required rows={4} maxLength={1500} placeholder={t("What are you planning?")}/></label>{formError&&<p role="alert" className="error">{formError}</p>}<button className="btn" type="submit">{t("Send via WhatsApp")} <ArrowUpRight size={18}/></button><small>{t("Your details will be used to compose a message in WhatsApp. Nothing is stored on this website.")}</small></form></div></section>
<Location locale={locale}/>
</main>
{footer}<a className="floating" aria-label={t("Chat with Srishty Interiors on WhatsApp")} href={offerEnquiry}><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><path d="M20.9 11.6a9 9 0 0 1-13.3 8L3 21l1.4-4.5a9 9 0 1 1 16.5-4.9Z"/><path fill="currentColor" stroke="none" d="M8.1 6.9c-.5 0-1.3.8-1.3 2 0 2.3 3.6 6.5 7.4 7.4 1.4.3 2.7-.5 2.8-1.7.1-.4 0-.5-.3-.7l-2-1c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.2-.6.1-1.6-.7-3-2-3.8-3.5-.1-.2 0-.4.1-.5l.7-.9c.1-.2.1-.4 0-.6l-.9-2c-.1-.2-.3-.3-.6-.3Z"/></svg></a>
</div>}
