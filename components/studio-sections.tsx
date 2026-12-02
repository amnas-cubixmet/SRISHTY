import {ArrowUpRight} from "lucide-react";
import {business,nav,whatsapp} from "@/lib/content";
import {Brand,Label} from "./brand";

export function About() {
  return <section id="about" className="shell section intro"><div className="intro-copy" data-reveal><Label>Our approach</Label><h2>Spaces that feel like home</h2><p>Srishty Interiors brings furniture and interior design together in Kottapady, Kothamangalam. We believe a beautiful space begins with understanding how you live.</p><p>Natural textures, considered proportions and a warm palette create rooms that feel comfortable, personal and enduring.</p><a className="text-link" href="#contact">Tell us about your space <ArrowUpRight size={17}/></a></div></section>;
}

export function Philosophy() {
  return <section className="philosophy"><div className="shell philosophy-grid"><div data-reveal><Label>A design philosophy</Label><h2>Beauty in every detail</h2><p>Good design is not only about what a room looks like. It is how the space works, how the materials feel and how naturally it fits into your life.</p><div className="principles">{["Thoughtful design","Functional spaces","Timeless aesthetics","Attention to detail"].map(p=><div key={p}>{p}</div>)}</div></div></div></section>;
}

export function Process() {
  return <section className="shell section process"><div data-reveal><Label>Start a conversation</Label><h2>From idea to home</h2><p>Here is a simple way to begin discussing your space with us.</p></div><div className="steps">{["Share your requirements","Discuss your design","Plan your space","Bring your vision to life"].map((s,i)=><div data-reveal key={s}><span>{String(i+1).padStart(2,"0")}</span><h3>{s}</h3></div>)}</div></section>;
}

export function Footer() {
  return <footer className="footer"><div className="shell"><div className="footer-grid"><div className="footer-brand"><Brand/><p>Thoughtful furniture and interior design in Kothamangalam, Kerala.</p></div><div className="footer-links"><h3 className="footer-title">Quick links</h3><nav aria-label="Footer navigation">{nav.map(n=><a key={n.id} href={"#"+n.id}>{n.label}</a>)}</nav></div><div className="footer-contact"><h3 className="footer-title">Get in touch</h3><a href={"tel:"+business.tel}>{business.phone}</a><a href={whatsapp()}>WhatsApp <ArrowUpRight size={14} aria-hidden="true"/></a><a className="footer-address" href={business.maps} target="_blank" rel="noopener noreferrer">{business.address}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Srishty Interiors</span><a href="#home">Back to top ↑</a></div></div></footer>;
}
