import {ArrowUpRight} from "lucide-react";
import {business,nav} from "@/lib/content";
import {translate,localizedWhatsApp,type Locale} from "@/lib/i18n";
import {Brand,Label} from "./brand";

export function About({locale}:{locale:Locale}) {
  const t=(value:string)=>translate(locale,value);
  return <section id="about" className="shell section intro"><div className="intro-copy" data-reveal><Label>{t("Our approach")}</Label><h2>{t("Spaces that feel like home")}</h2><p>{t("Srishty Interiors brings furniture and interior design together in Kottapady, Kothamangalam. We believe a beautiful space begins with understanding how you live.")}</p><p>{t("Natural textures, considered proportions and a warm palette create rooms that feel comfortable, personal and enduring.")}</p><a className="text-link" href="#contact">{t("Tell us about your space")} <ArrowUpRight size={17}/></a></div></section>;
}

export function Philosophy({locale}:{locale:Locale}) {
  const t=(value:string)=>translate(locale,value);
  return <section className="philosophy"><div className="shell philosophy-grid"><div data-reveal><Label>{t("Why choose Srishty")}</Label><h2>{t("Furniture that fits your plans")}</h2><p>{t("Compare designs, ask about measurements and get pricing directly from our team in Kottapady.")}</p><div className="principles">{["Budget-led selection","Furniture & interiors","Direct price enquiries","Local contact"].map(p=><div key={p}>{t(p)}</div>)}</div></div></div></section>;
}

export function Process({locale}:{locale:Locale}) {
  const t=(value:string)=>translate(locale,value);
  const questions = [
    ["How can I check furniture prices?", "Check the starting prices in the furniture catalogue and use Enquire on WhatsApp to confirm final pricing and availability."],
    ["Which collections can I explore?", "Browse dining furniture, seating, beds, bunk beds and accent tables. Contact us to confirm availability."],
    ["Can I request a custom size?", "Send the dimensions and a reference photograph so the team can confirm what is possible."],
    ["Can I discuss interior design?", "Yes. Share your floor plan or room photographs and your budget to begin."],
    ["Where can I visit?", "Find Srishty Interiors in Kottapady P.O., Kothamangalam. Use Get directions below and call ahead to confirm visiting hours."],
    ["How do I contact you on WhatsApp?", "Use the WhatsApp enquiry button or message +91 8547205939 directly."]
  ];
  return <section className="shell section faq"><h2>{t("Frequently asked questions")}</h2>{questions.map(([q,a])=><details key={q}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}</section>;
}

export function Footer({locale}:{locale:Locale}) {
  const t=(value:string)=>translate(locale,value);
  return <footer className="footer"><div className="shell"><div className="footer-grid"><div className="footer-brand"><Brand/><p>{t("Thoughtful furniture and interior design in Kothamangalam, Kerala.")}</p></div><div className="footer-links"><h3 className="footer-title">{t("Quick links")}</h3><nav aria-label={t("Footer navigation")}>{nav.map(n=><a key={n.id} href={"#"+n.id}>{t(n.label)}</a>)}</nav></div><div className="footer-contact"><h3 className="footer-title">{t("Get in touch")}</h3><a href={"tel:"+business.tel}>{business.phone}</a><a href={localizedWhatsApp(locale)}>WhatsApp <ArrowUpRight size={14} aria-hidden="true"/></a><a className="footer-address" href={business.maps} target="_blank" rel="noopener noreferrer">{t(business.address)}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Srishty Interiors</span><a href="#home">{t("Back to top ↑")}</a></div></div></footer>;
}
