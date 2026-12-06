"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,ArrowUpRight,Menu,X} from "lucide-react";
import {nav} from "@/lib/content";
import Link from "next/link";
import {translate,localizedWhatsApp,type Locale} from "@/lib/i18n";
import {Brand} from "./brand";

export function Header({locale,pagePath="/"}:{locale:Locale;pagePath?:string}) {
  const home=locale==="ml"?"/ml":"/";
  const sectionHref=(id:string)=>pagePath==="/"? "#"+id : home+"#"+id;
  const otherPath=(lang:Locale)=>lang==="ml"?"/ml"+(pagePath==="/"?"":pagePath):pagePath;
  const t=(value:string)=>translate(locale,value);
  useEffect(()=>{document.documentElement.lang=locale+"-IN";document.cookie="srishty_language="+locale+"; path=/; max-age=31536000; SameSite=Lax";},[locale]);
  const header = useRef<HTMLElement>(null);
  const disclosure = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState("home");
  function closeMenu() {
    if (disclosure.current) disclosure.current.open = false;
  }
  useEffect(() => {
    const sections = nav.map(({id}) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = (header.current?.offsetHeight ?? 90) + 32;
      let current = "home";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= threshold) current = section.id;
      }
      if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive(current);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function onKey(event:KeyboardEvent) {
      if (event.key === "Escape" && disclosure.current?.open) {
        closeMenu();
        disclosure.current.querySelector("summary")?.focus({preventScroll:true});
      }
    }
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    window.addEventListener("pageshow",schedule);
    window.addEventListener("keydown",onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      window.removeEventListener("pageshow",schedule);
      window.removeEventListener("keydown",onKey);
    };
  }, []);
  return <header ref={header} className="header"><div className="shell header-inner">
    <Brand href={pagePath==="/"?"#home":home}/>
    <nav aria-label={t("Main navigation")} className="desktop-nav">
      {nav.map(n=><a key={n.id} href={sectionHref(n.id)} aria-current={pagePath==="/"&&active===n.id?"location":undefined}>{t(n.label)}</a>)}
    </nav>
    <div className="language-switch" role="group" aria-label={locale==="ml"?"ഭാഷ":"Language"}><Link href={otherPath("en")} hrefLang="en-IN" lang="en" aria-current={locale==="en"?"page":undefined}>EN</Link><Link href={otherPath("ml")} hrefLang="ml-IN" lang="ml" aria-current={locale==="ml"?"page":undefined}>മലയാളം</Link></div>
    <a className="header-cta" href={localizedWhatsApp(locale)}>WhatsApp <ArrowUpRight size={15}/></a>
    <details ref={disclosure} className="menu-disclosure">
      <summary role="button" className="menu-toggle" aria-controls="mobile-menu">
        <span className="menu-open"><Menu aria-hidden="true"/><span className="sr-only">{t("Open menu")}</span></span>
        <span className="menu-close"><X aria-hidden="true"/><span className="sr-only">{t("Close menu")}</span></span>
      </summary>
      <nav id="mobile-menu" aria-label={t("Mobile navigation")} className="mobile-nav">
        {nav.map(n=><a key={n.id} href={sectionHref(n.id)} aria-current={pagePath==="/"&&active===n.id?"location":undefined} onClick={closeMenu}>{t(n.label)}<ArrowUpRight size={18}/></a>)}
        <a href={localizedWhatsApp(locale)} onClick={closeMenu}>WhatsApp <ArrowRight size={18}/></a>
      </nav>
    </details>
  </div></header>;
}
