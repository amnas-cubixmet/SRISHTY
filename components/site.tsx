"use client";
import Image from "next/image";
import {preload} from "react-dom";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {ArrowRight,ArrowUpRight,X,Phone,MapPin,MessageCircle,Plus} from "lucide-react";
import hero from "@/lib/hero.json";
import {Header} from "./header";
import {Label} from "./brand";
import {Location} from "./location";
import {business,photos,services,whatsapp,type Photo} from "@/lib/content";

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
const filters=["All","Living Spaces","Furniture","Bedroom","Kitchen","Interiors"];
export default function Site({about,philosophy,process,footer}:{about:React.ReactNode;philosophy:React.ReactNode;process:React.ReactNode;footer:React.ReactNode}){
const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
const [filter,setFilter]=useState("All"),[active,setActive]=useState<Photo|null>(null);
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
<section id="home" className="shell hero"><div className="hero-copy"><div data-hero><Label>Furniture & interior design · Kerala</Label></div><h1 data-hero>Designed for living, crafted for life</h1><p data-hero>Thoughtful furniture and timeless interiors for spaces that feel like you.</p><div data-hero className="actions"><a className="btn" href="#gallery">Explore our designs <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a></div></div><div className="hero-visual" data-hero><PhotoFrame photo={photos[0]} priority className="hero-photo"/><p className="image-note">Design inspiration</p></div></section>
{about}
<section id="services" className="section service-section"><div className="shell"><div className="section-head" data-reveal><div><Label>Explore possibilities</Label><h2>Made for your space</h2></div><p>Discover directions for your home and talk to us about your specific requirements and availability.</p></div><div className="services-grid">{services.map(s=><article key={s.title} data-reveal><PhotoFrame photo={s.photo} sizes="(min-width: 1264px) 384px, (min-width: 900px) calc(33.33vw - 38px), (min-width: 600px) calc(50vw - 44px), calc(100vw - 36px)"/><div className="service-title"><h3>{s.title}</h3><a aria-label={"Enquire about "+s.title} href="#contact" onClick={()=>setService(s.title)}><ArrowUpRight size={20}/></a></div><p>{s.desc}</p></article>)}</div></div></section>
<section id="gallery" className="shell section gallery"><div className="section-head" data-reveal><div><Label>Design inspiration</Label><h2>Rooms to remember</h2></div><p>A curated collection of interior and furniture inspiration. These are reference photographs, not completed Srishty projects.</p></div><div className="filters" aria-label="Gallery categories">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="gallery-grid" data-reveal>{photos.filter(p=>filter==="All"||p.category===filter).map(p=><button className="gallery-item" key={p.id} type="button" onClick={()=>setActive(p)} aria-label={"View "+p.title}><PhotoFrame photo={p} sizes="(min-width: 1264px) 384px, (min-width: 900px) calc(33.33vw - 38px), (min-width: 600px) calc(50vw - 38px), calc(50vw - 24px)"/><span className="gallery-caption"><span>{p.title}<small>{p.category}</small></span><Plus size={18}/></span></button>)}</div></section>
<dialog ref={dialog} className="lightbox" aria-label="Design image viewer" onClose={()=>setActive(null)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>{active&&<div className="lightbox-inner"><button type="button" autoFocus aria-label="Close image" className="close-image" onClick={()=>dialog.current?.close()}><X/></button><PhotoFrame photo={active} sizes="90vw"/><p>{active.title} · Design inspiration</p></div>}</dialog>
{philosophy}
{process}
<section id="contact" className="contact section"><div className="shell contact-grid"><div data-reveal><Label>Get in touch</Label><h2>Let’s create something beautiful</h2><p>Tell us what you have in mind. Start a conversation directly on WhatsApp or contact us by phone.</p><div className="contact-links"><a href={"tel:"+business.tel}><Phone size={20}/><span><small>Call us</small>{business.phone}</span><ArrowUpRight size={17}/></a><a href={whatsapp()}><MessageCircle size={20}/><span><small>Chat with us</small>WhatsApp enquiry</span><ArrowUpRight size={17}/></a><a href={business.maps} target="_blank" rel="noreferrer"><MapPin size={20}/><span><small>Find us in Kottapady</small>{business.address}</span><ArrowUpRight size={17}/></a></div></div><form onSubmit={submit} className="enquiry" data-reveal><h3>Tell us about your project</h3><label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Full name"/></label><label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} placeholder="+91"/></label><label>Interested in<select value={service} onChange={e=>setService(e.target.value)} required><option value="">Select a topic</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Complete interior discussion</option><option>Other enquiry</option></select></label><label>Tell us a little more<textarea name="message" required rows={4} maxLength={1500} placeholder="What are you planning?"/></label>{formError&&<p role="alert" className="error">{formError}</p>}<button className="btn" type="submit">Send via WhatsApp <ArrowUpRight size={18}/></button><small>Your details will be used to compose a message in WhatsApp. Nothing is stored on this website.</small></form></div></section>
<Location/>
</main>
{footer}<a className="floating" aria-label="Chat with Srishty Interiors on WhatsApp" href={whatsapp()}><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><path d="M20.9 11.6a9 9 0 0 1-13.3 8L3 21l1.4-4.5a9 9 0 1 1 16.5-4.9Z"/><path fill="currentColor" stroke="none" d="M8.1 6.9c-.5 0-1.3.8-1.3 2 0 2.3 3.6 6.5 7.4 7.4 1.4.3 2.7-.5 2.8-1.7.1-.4 0-.5-.3-.7l-2-1c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.2-.6.1-1.6-.7-3-2-3.8-3.5-.1-.2 0-.4.1-.5l.7-.9c.1-.2.1-.4 0-.6l-.9-2c-.1-.2-.3-.3-.6-.3Z"/></svg></a>
</div>}
