"use client";
import Image from "next/image";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {ArrowRight,ArrowUpRight,Menu,X,Phone,MapPin,MessageCircle,Plus} from "lucide-react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {business,nav,photos,services,whatsapp,type Photo} from "@/lib/content";

function Brand(){return <a className="brand" href="#home" aria-label="Srishty Interiors home"><span><strong>SRISHTY</strong><small>INTERIORS</small></span></a>}
function Label({children}:{children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
function PhotoFrame({photo,sources,className="",priority=false,sizes="(max-width: 767px) 100vw, 50vw"}:{photo:Photo;sources:Record<number,string>;className?:string;priority?:boolean;sizes?:string}){return <div className={"photo "+className}><Image src={sources[photo.id]} alt={photo.alt} fill sizes={sizes} priority={priority} /></div>}
const filters=["All","Living Spaces","Furniture","Bedroom","Kitchen","Interiors"];
export default function Site({sources}:{sources:Record<number,string>}){
const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
const [menu,setMenu]=useState(false),[filter,setFilter]=useState("All"),[active,setActive]=useState<Photo|null>(null);
const [service,setService]=useState(""),[formError,setFormError]=useState("");
const [activeSection,setActiveSection]=useState("home");
useEffect(()=>{let frame=0;const sections=nav.map(n=>({id:n.id,element:document.getElementById(n.id)}));const update=()=>{frame=0;const headerHeight=root.current?.querySelector("header")?.getBoundingClientRect().height??90;const threshold=headerHeight+32;let current="home";for(const section of sections){if(section.element&&section.element.getBoundingClientRect().top<=threshold)current=section.id;}if(window.scrollY>0&&window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2)current="contact";setActiveSection(current);};const schedule=()=>{if(!frame)frame=window.requestAnimationFrame(update);};schedule();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);window.addEventListener("hashchange",schedule);window.addEventListener("load",schedule);return()=>{window.cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);window.removeEventListener("hashchange",schedule);window.removeEventListener("load",schedule);};},[]);
useEffect(()=>{
  const container=root.current;
  if(!container)return;
  gsap.registerPlugin(ScrollTrigger);
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const elements=Array.from(container.querySelectorAll<HTMLElement>("[data-hero],[data-reveal]"));
  const revealed=new Set<HTMLElement>();
  const running=new Map<HTMLElement,gsap.core.Tween>();
  let frame=0;
  const clear=(el:HTMLElement)=>gsap.set(el,{clearProps:"opacity,transform"});
  const finish=()=>{for(const [el,tween] of running){tween.kill();clear(el);}running.clear();};
  const visible=(el:HTMLElement)=>{const rect=el.getBoundingClientRect();return rect.bottom>0&&rect.top<window.innerHeight*.95;};
  const reveal=(el:HTMLElement)=>{
    if(revealed.has(el)||document.hidden||!visible(el))return;
    revealed.add(el);
    if(motion.matches)return;
    const tween=gsap.fromTo(el,{opacity:.78,y:12},{opacity:1,y:0,duration:.48,ease:"power2.out",overwrite:"auto",onComplete:()=>{running.delete(el);clear(el);}});
    running.set(el,tween);
  };
  const triggers=elements.map(el=>ScrollTrigger.create({trigger:el,start:"top 94%",end:"bottom top",onEnter:()=>reveal(el),onEnterBack:()=>reveal(el)}));
  const resume=()=>{
    window.cancelAnimationFrame(frame);
    if(document.hidden){finish();return;}
    frame=window.requestAnimationFrame(()=>{frame=0;ScrollTrigger.refresh();elements.forEach(reveal);});
  };
  const onMotionChange=()=>{if(motion.matches)finish();resume();};
  document.addEventListener("visibilitychange",resume);
  window.addEventListener("pageshow",resume);
  window.addEventListener("orientationchange",resume);
  motion.addEventListener("change",onMotionChange);
  resume();
  return()=>{window.cancelAnimationFrame(frame);document.removeEventListener("visibilitychange",resume);window.removeEventListener("pageshow",resume);window.removeEventListener("orientationchange",resume);motion.removeEventListener("change",onMotionChange);triggers.forEach(trigger=>trigger.kill());finish();};
},[]);
useEffect(()=>{if(active && !dialog.current?.open)dialog.current?.showModal();},[active]);
useEffect(()=>{if(!menu)return;const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenu(false)};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[menu]);
function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get("name")||"").trim(),phone=String(data.get("phone")||"").trim(),digits=phone.replace(/\D/g,""),message=String(data.get("message")||"").trim();if(!name||digits.length<10||digits.length>15||!service||!message){setFormError("Please enter your name, a valid phone number, a topic and a message.");return}setFormError("");window.location.assign(whatsapp("Hello Srishty Interiors, I would like to enquire.\n\nName: "+name+"\nPhone: "+phone+"\nInterested in: "+service+"\nMessage: "+message));}
return <div ref={root}>
<a className="skip" href="#main">Skip to content</a>
<header className="header"><div className="shell header-inner"><Brand/><nav aria-label="Main navigation" className="desktop-nav">{nav.map(n=><a key={n.id} href={"#"+n.id} aria-current={activeSection===n.id?"location":undefined} onClick={()=>setActiveSection(n.id)}>{n.label}</a>)}</nav><a className="header-cta" href="#contact">Enquire now <ArrowUpRight size={15}/></a><button className="menu-toggle" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} aria-controls="mobile-menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div><nav id="mobile-menu" aria-label="Mobile navigation" className={"mobile-nav "+(menu?"is-open":"")} inert={!menu}>{nav.map(n=><a key={n.id} href={"#"+n.id} aria-current={activeSection===n.id?"location":undefined} onClick={()=>{setActiveSection(n.id);setMenu(false)}}>{n.label}<ArrowUpRight size={18}/></a>)}<a href="#contact" onClick={()=>setMenu(false)}>Enquire now <ArrowRight size={18}/></a></nav></header>
<main id="main">
<section id="home" className="shell hero"><div className="hero-copy"><div data-hero><Label>Furniture & interior design · Kerala</Label></div><h1 data-hero>Designed for living, crafted for life</h1><p data-hero>Thoughtful furniture and timeless interiors for spaces that feel like you.</p><div data-hero className="actions"><a className="btn" href="#gallery">Explore our designs <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a></div></div><div className="hero-visual" data-reveal><PhotoFrame photo={photos[0]} sources={sources} priority className="hero-photo"/><p className="image-note">Design inspiration</p></div></section>
<section id="about" className="shell section intro"><div className="intro-copy" data-reveal><Label>Our approach</Label><h2>Spaces that feel like home</h2><p>Srishty Interiors brings furniture and interior design together in Kottapady, Kothamangalam. We believe a beautiful space begins with understanding how you live.</p><p>Natural textures, considered proportions and a warm palette create rooms that feel comfortable, personal and enduring.</p><a className="text-link" href="#contact">Tell us about your space <ArrowUpRight size={17}/></a></div></section>
<section id="services" className="section service-section"><div className="shell"><div className="section-head" data-reveal><div><Label>Explore possibilities</Label><h2>Made for your space</h2></div><p>Discover directions for your home and talk to us about your specific requirements and availability.</p></div><div className="services-grid">{services.map(s=><article key={s.title} data-reveal><PhotoFrame photo={s.photo} sources={sources} sizes="(max-width: 767px) 100vw, 33vw"/><div className="service-title"><h3>{s.title}</h3><a aria-label={"Enquire about "+s.title} href="#contact" onClick={()=>setService(s.title)}><ArrowUpRight size={20}/></a></div><p>{s.desc}</p></article>)}</div></div></section>
<section id="gallery" className="shell section gallery"><div className="section-head" data-reveal><div><Label>Design inspiration</Label><h2>Rooms to remember</h2></div><p>A curated collection of interior and furniture inspiration. These are reference photographs, not completed Srishty projects.</p></div><div className="filters" aria-label="Gallery categories">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="gallery-grid" data-reveal>{photos.filter(p=>filter==="All"||p.category===filter).map(p=><button className="gallery-item" key={p.id} type="button" onClick={()=>setActive(p)} aria-label={"View "+p.title}><PhotoFrame photo={p} sources={sources} sizes="(max-width: 767px) 50vw, 33vw"/><span className="gallery-caption"><span>{p.title}<small>{p.category}</small></span><Plus size={18}/></span></button>)}</div></section>
<dialog ref={dialog} className="lightbox" aria-label="Design image viewer" onClose={()=>setActive(null)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>{active&&<div className="lightbox-inner"><button type="button" autoFocus aria-label="Close image" className="close-image" onClick={()=>dialog.current?.close()}><X/></button><PhotoFrame photo={active} sources={sources} sizes="90vw"/><p>{active.title} · Design inspiration</p></div>}</dialog>
<section className="philosophy"><div className="shell philosophy-grid"><div data-reveal><Label>A design philosophy</Label><h2>Beauty in every detail</h2><p>Good design is not only about what a room looks like. It is how the space works, how the materials feel and how naturally it fits into your life.</p><div className="principles">{["Thoughtful design","Functional spaces","Timeless aesthetics","Attention to detail"].map(p=><div key={p}>{p}</div>)}</div></div></div></section>
<section className="shell section process"><div data-reveal><Label>Start a conversation</Label><h2>From idea to home</h2><p>Here is a simple way to begin discussing your space with us.</p></div><div className="steps">{["Share your requirements","Discuss your design","Plan your space","Bring your vision to life"].map((s,i)=><div data-reveal key={s}><span>{String(i+1).padStart(2,"0")}</span><h3>{s}</h3></div>)}</div></section>
<section id="contact" className="contact section"><div className="shell contact-grid"><div data-reveal><Label>Get in touch</Label><h2>Let’s create something beautiful</h2><p>Tell us what you have in mind. Start a conversation directly on WhatsApp or contact us by phone.</p><div className="contact-links"><a href={"tel:"+business.tel}><Phone size={20}/><span><small>Call us</small>{business.phone}</span><ArrowUpRight size={17}/></a><a href={whatsapp()}><MessageCircle size={20}/><span><small>Chat with us</small>WhatsApp enquiry</span><ArrowUpRight size={17}/></a><a href={business.maps} target="_blank" rel="noreferrer"><MapPin size={20}/><span><small>Find us in Kottapady</small>{business.address}</span><ArrowUpRight size={17}/></a></div></div><form onSubmit={submit} className="enquiry" data-reveal><h3>Tell us about your project</h3><label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Full name"/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={25} placeholder="+91"/></label><label>Interested in<select value={service} onChange={e=>setService(e.target.value)} required><option value="">Select a topic</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Complete interior discussion</option><option>Other enquiry</option></select></label><label>Tell us a little more<textarea name="message" required rows={4} maxLength={1500} placeholder="What are you planning?"/></label>{formError&&<p role="alert" className="error">{formError}</p>}<button className="btn" type="submit">Send via WhatsApp <ArrowUpRight size={18}/></button><small>Your details will be used to compose a message in WhatsApp. Nothing is stored on this website.</small></form></div></section>
<section id="location" className="location-section" aria-label="Location"><div className="shell"><div className="location-map" data-reveal><iframe title="Google Maps view of Kottapady, Kothamangalam" src={"https://maps.google.com/maps?q="+encodeURIComponent("Kottapady, Kothamangalam, Ernakulam, Kerala, India")+"&z=14&output=embed"} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><div className="location-map-caption"><div><strong>{business.name}</strong><span className="location-map-address">Kottapady, Kothamangalam</span></div><a href={business.maps} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={15} aria-hidden="true"/></a></div></div></div></section>
</main>
<footer className="footer"><div className="shell"><div className="footer-grid"><div><Brand/><p>Thoughtful furniture and interior design in Kothamangalam, Kerala.</p></div><nav aria-label="Footer navigation">{nav.map(n=><a key={n.id} href={"#"+n.id}>{n.label}</a>)}</nav><div><a href={"tel:"+business.tel}>{business.phone}</a><a href={whatsapp()}>WhatsApp</a><a href={business.maps} target="_blank" rel="noreferrer">{business.address}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Srishty Interiors</span><a href="#home">Back to top ↑</a></div></div></footer><a className="floating" aria-label="Chat with Srishty Interiors on WhatsApp" href={whatsapp()}><MessageCircle size={23}/></a>
</div>}
