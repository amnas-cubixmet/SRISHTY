import {ArrowUpRight} from "lucide-react";
import {business,nav,whatsapp} from "@/lib/content";
import {Brand,Label} from "./brand";

export function About() {
  return <section id="about" className="shell section intro"><div className="intro-copy" data-reveal><Label>Our approach</Label><h2>Good Quality. Great Prices. Happy Homes.</h2><p>At Srishty Interiors in Kottapady, Kothamangalam, we believe every home deserves comfortable, attractive furniture without unnecessary spending.</p><p>Our aim is to help you explore options that fit your space, everyday needs and budget. Contact our team to discuss current furniture choices and prices.</p><a className="text-link" href="#contact">Tell us about your space <ArrowUpRight size={17}/></a></div></section>;
}

export function Philosophy() {
  return <section className="philosophy"><div className="shell philosophy-grid"><div data-reveal><Label>Why choose Srishty</Label><h2>Better furniture choices for your budget</h2><p>Compare designs, ask about measurements and get pricing directly from our team in Kottapady.</p><div className="principles">{["Budget-led selection","Everyday comfort","Direct price enquiries","Local contact"].map(p=><div key={p}>{p}</div>)}</div></div></div></section>;
}

export function Process() {
  const questions = [
    ["How can I check furniture prices?", "Choose Enquire for Best Price under a piece to ask about its price and available offers on WhatsApp."],
    ["Which collections can I explore?", "Browse dining furniture, seating, beds, bunk beds and accent tables. Contact us to confirm availability."],
    ["Can I request a custom size?", "Send the dimensions and a reference photograph so the team can confirm what is possible."],
    ["Can I discuss interior design?", "Share your floor plan or room photographs and budget so we can confirm the available scope."],
    ["Can I ask for furniture within my budget?", "Yes. Share your budget and preferred design so we can discuss suitable options and current prices."],
    ["Are complete home furniture packages available?", "Ask our team about current combinations and package availability. No fixed package price has been published."],
    ["Do you provide delivery?", "Please ask us to confirm delivery options, fees and timelines for your location."],
    ["Where can I visit?", "Find Srishty Interiors in Kottapady P.O., Kothamangalam. Use Get directions below and call ahead to confirm visiting hours."],
    ["How do I contact you on WhatsApp?", "Use the WhatsApp enquiry button or message +91 8547205939 directly."]
  ];
  return <section className="shell section faq"><h2>Frequently asked questions</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;
}

export function Footer() {
  return <footer className="footer"><div className="shell"><div className="footer-grid"><div className="footer-brand"><Brand/><p>Good Quality. Great Prices. Happy Homes. Furniture enquiries in Kottapady, Kothamangalam.</p></div><div className="footer-links"><h3 className="footer-title">Quick links</h3><nav aria-label="Footer navigation">{nav.map(n=><a key={n.id} href={"#"+n.id}>{n.label}</a>)}</nav></div><div className="footer-contact"><h3 className="footer-title">Get in touch</h3><a href={"tel:"+business.tel}>{business.phone}</a><a href={whatsapp()}>WhatsApp <ArrowUpRight size={14} aria-hidden="true"/></a><a className="footer-address" href={business.maps} target="_blank" rel="noopener noreferrer">{business.address}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Srishty Interiors</span><a href="#home">Back to top ↑</a></div></div></footer>;
}
