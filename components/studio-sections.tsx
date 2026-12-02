import {ArrowUpRight} from "lucide-react";
import {business,nav,whatsapp} from "@/lib/content";
import {Brand,Label} from "./brand";

export function About() {
  return <section id="about" className="shell section intro"><div className="intro-copy" data-reveal><Label>Our approach</Label><h2>Spaces that feel like home</h2><p>Srishty Interiors brings furniture and interior design together in Kottapady, Kothamangalam. We believe a beautiful space begins with understanding how you live.</p><p>Natural textures, considered proportions and a warm palette create rooms that feel comfortable, personal and enduring.</p><a className="text-link" href="#contact">Tell us about your space <ArrowUpRight size={17}/></a></div></section>;
}

export function Philosophy() {
  return <section className="philosophy"><div className="shell philosophy-grid"><div data-reveal><Label>Why choose Srishty</Label><h2>Furniture that fits your plans</h2><p>Compare designs, ask about measurements and get pricing directly from our team in Kottapady.</p><div className="principles">{["Budget-led selection","Furniture & interiors","Direct price enquiries","Local contact"].map(p=><div key={p}>{p}</div>)}</div></div></div></section>;
}

export function Process() {
  const questions = [
    ["How can I check furniture prices?", "Choose Enquire for Best Price under a piece to ask about its price and available offers on WhatsApp."],
    ["Which collections can I explore?", "Browse dining furniture, seating, beds, bunk beds and accent tables. Contact us to confirm availability."],
    ["Can I request a custom size?", "Send the dimensions and a reference photograph so the team can confirm what is possible."],
    ["Can I discuss interior design?", "Yes. Share your floor plan or room photographs and your budget to begin."],
    ["Where can I visit?", "Find Srishty Interiors in Kottapady P.O., Kothamangalam. Use Get directions below and call ahead to confirm visiting hours."],
    ["How do I contact you on WhatsApp?", "Use the WhatsApp enquiry button or message +91 8547205939 directly."]
  ];
  return <section className="shell section faq"><h2>Frequently asked questions</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;
}

export function Footer() {
  return <footer className="footer"><div className="shell"><div className="footer-grid"><div className="footer-brand"><Brand/><p>Thoughtful furniture and interior design in Kothamangalam, Kerala.</p></div><div className="footer-links"><h3 className="footer-title">Quick links</h3><nav aria-label="Footer navigation">{nav.map(n=><a key={n.id} href={"#"+n.id}>{n.label}</a>)}</nav></div><div className="footer-contact"><h3 className="footer-title">Get in touch</h3><a href={"tel:"+business.tel}>{business.phone}</a><a href={whatsapp()}>WhatsApp <ArrowUpRight size={14} aria-hidden="true"/></a><a className="footer-address" href={business.maps} target="_blank" rel="noopener noreferrer">{business.address}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Srishty Interiors</span><a href="#home">Back to top ↑</a></div></div></footer>;
}
