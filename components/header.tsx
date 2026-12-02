"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,ArrowUpRight,Menu,X} from "lucide-react";
import {nav,whatsapp} from "@/lib/content";
import {Brand} from "./brand";

export function Header() {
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
    <Brand/>
    <nav aria-label="Main navigation" className="desktop-nav">
      {nav.map(n=><a key={n.id} href={"#"+n.id} aria-current={active===n.id?"location":undefined}>{n.label}</a>)}
    </nav>
    <a className="header-cta" href={whatsapp()}>WhatsApp <ArrowUpRight size={15}/></a>
    <details ref={disclosure} className="menu-disclosure">
      <summary role="button" className="menu-toggle" aria-controls="mobile-menu">
        <span className="menu-open"><Menu aria-hidden="true"/><span className="sr-only">Open menu</span></span>
        <span className="menu-close"><X aria-hidden="true"/><span className="sr-only">Close menu</span></span>
      </summary>
      <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-nav">
        {nav.map(n=><a key={n.id} href={"#"+n.id} aria-current={active===n.id?"location":undefined} onClick={closeMenu}>{n.label}<ArrowUpRight size={18}/></a>)}
        <a href={whatsapp()} onClick={closeMenu}>WhatsApp <ArrowRight size={18}/></a>
      </nav>
    </details>
  </div></header>;
}
