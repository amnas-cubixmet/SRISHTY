import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "./header";
import { business } from "@/lib/content";
import { catalogue, catalogueEnquiry, formatPrice } from "@/lib/catalogue";
import { localizedWhatsApp,translate,type Locale } from "@/lib/i18n";
import { categoryPath, furnitureCopy, galleryFor, informationPages, infoSlugs, localePath, productPath, resolveFurniture, searchCategories,type InfoSlug } from "@/lib/search-pages";
import { siteUrl } from "@/lib/seo";

const label=(locale:Locale,en:string,ml:string)=>locale==="ml"?ml:en;
const absolute=(locale:Locale,path:string)=>new URL(localePath(locale,path),siteUrl).href;
const json=(value:unknown)=>JSON.stringify(value).replace(/</g,"\\u003c");
type Product=typeof catalogue[number];

export function SearchDirectory({locale}:{locale:Locale}){
  return <section className="shell seo-directory" aria-label={label(locale,"Explore collections and showroom","കളക്ഷനുകളും ഷോറൂമും")}>
    <h2>{label(locale,"Explore furniture collections","ഫർണിച്ചർ കളക്ഷനുകൾ കാണാം")}</h2>
    <nav className="seo-links" aria-label={label(locale,"Furniture pages","ഫർണിച്ചർ പേജുകൾ")}>
      <Link href={localePath(locale,"/furniture")}>{label(locale,"All furniture","എല്ലാ ഫർണിച്ചറുകളും")}</Link>
      {searchCategories.map(c=><Link key={c.slug} href={localePath(locale,categoryPath(c.slug))}>{c.name[locale]}</Link>)}
      {infoSlugs.map(s=><Link key={s} href={localePath(locale,"/"+s)}>{informationPages[s].name[locale]}</Link>)}
    </nav>
  </section>;
}
function ContactActions({locale}:{locale:Locale}){
  return <div className="actions"><a className="btn" href={localizedWhatsApp(locale)}>{translate(locale,"Enquire on WhatsApp")}</a><a className="text-link" href={"tel:"+business.tel}>{translate(locale,"Call Now")} · {business.phone}</a><a className="text-link" href={business.maps}>{translate(locale,"Get directions")}</a></div>;
}
function ProductCard({locale,product}:{locale:Locale;product:Product}){
  const price=product.price??product.variants?.[0]?.price;
  return <article className="seo-card"><Link href={localePath(locale,productPath(product.id))}>
    <div className="photo"><Image src={"/images/furniture/catalogue/"+product.id+".webp"} alt={product.name[locale]} fill sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw"/></div>
    <h3>{product.name[locale]}</h3></Link><p>{product.description[locale]}</p>
    {price!==undefined&&<p>{label(locale,"Starting from ","")}{formatPrice(price)}{label(locale,""," മുതൽ")}</p>}
    <Link className="text-link" href={localePath(locale,productPath(product.id))}>{label(locale,"Product details","ഉൽപ്പന്ന വിവരങ്ങൾ")}</Link></article>;
}
function Shell({locale,path,name,children,parents=[]}:{locale:Locale;path:string;name:string;children:React.ReactNode;parents?:{name:string;path:string}[]}){
  const crumbs=[{name:translate(locale,"Home"),path:"/"},...parents,{name,path}];
  const schema={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c.name,item:absolute(locale,c.path)}))};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:json(schema)}}/><a className="skip" href="#main">{translate(locale,"Skip to content")}</a><Header locale={locale} pagePath={path}/>
    <main id="main" className="shell seo-page"><nav aria-label={label(locale,"Breadcrumb","പേജ് വഴി")} className="seo-crumbs">{crumbs.map((c,i)=>i===crumbs.length-1?<span key={c.path} aria-current="page">{c.name}</span>:<Link key={c.path} href={localePath(locale,c.path)}>{c.name} /</Link>)}</nav>
    <p className="eyebrow">{label(locale,"Srishty Interiors · Kottapady, Kothamangalam","സൃഷ്ടി ഇന്റീരിയേഴ്സ് · കോട്ടപ്പടി, കോതമംഗലം")}</p><h1>{name}</h1>{children}<ContactActions locale={locale}/></main>
    <SearchDirectory locale={locale}/><footer className="footer"><div className="shell"><p>{business.name}</p><p>{translate(locale,business.address)}</p><a href={"tel:"+business.tel}>{business.phone}</a></div></footer></>;
}
export function FurnitureSearchPage({locale,slug=[]}:{locale:Locale;slug?:string[]}){
  const page=resolveFurniture(slug),copy=furnitureCopy(locale,slug);if(!page||!copy)notFound();
  const furnitureCrumb={name:translate(locale,"Furniture"),path:"/furniture"};
  if(page.kind==="product"){
    const p=page.product;const category=searchCategories.find(c=>c.productIds.includes(p.id));const price=p.price??p.variants?.[0]?.price;
    const parents=[furnitureCrumb,...(category?[{name:category.name[locale],path:categoryPath(category.slug)}]:[])];
    const productSchema={"@context":"https://schema.org","@type":"Product","@id":absolute(locale,copy.path)+"#product",name:p.name[locale],description:p.description[locale],image:new URL("/images/furniture/catalogue/"+p.id+".webp",siteUrl).href,category:p.category[locale],url:absolute(locale,copy.path)};
    return <Shell locale={locale} path={copy.path} name={copy.name} parents={parents}>
      {!p.variants&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:json(productSchema)}}/>}
      <div className="seo-product"><div className="photo"><Image src={"/images/furniture/catalogue/"+p.id+".webp"} alt={p.name[locale]} fill sizes="(max-width: 700px) 90vw, 50vw" loading="eager"/></div><div><p>{p.description[locale]}</p>
      {price!==undefined&&<p className="seo-price">{label(locale,"Starting from ","")}{formatPrice(price)}{label(locale,""," മുതൽ")}</p>}
      {p.variants&&<ul>{p.variants.map(v=><li key={v.name.en}>{v.name[locale]} · {label(locale,"Starting from ","")}{formatPrice(v.price)}{label(locale,""," മുതൽ")} — <a className="text-link" href={catalogueEnquiry(locale,v.name[locale],v.price)}>{translate(locale,"Enquire on WhatsApp")}</a></li>)}</ul>}
      <p>{label(locale,"Confirm exact dimensions, finish, final price and availability before ordering.","ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് കൃത്യമായ അളവ്, ഫിനിഷ്, അന്തിമ വില, ലഭ്യത എന്നിവ ഉറപ്പാക്കുക.")}</p>{price!==undefined&&<a className="btn" href={catalogueEnquiry(locale,p.name[locale],price)}>{translate(locale,"Enquire on WhatsApp")}</a>}</div></div>
      {category&&<section className="seo-related"><h2>{label(locale,"Related collection","ബന്ധപ്പെട്ട കളക്ഷൻ")}</h2><Link className="text-link" href={localePath(locale,categoryPath(category.slug))}>{category.name[locale]}</Link></section>}</Shell>;
  }
  const products=page.kind==="category"?catalogue.filter(p=>page.category.productIds.includes(p.id)):catalogue;
  return <Shell locale={locale} path={copy.path} name={copy.name} parents={page.kind==="category"?[furnitureCrumb]:[]}>
    <p>{copy.intro}</p>{page.kind==="index"&&<nav className="seo-links" aria-label={translate(locale,"Furniture")}>{searchCategories.map(c=><Link key={c.slug} href={localePath(locale,categoryPath(c.slug))}>{c.name[locale]}</Link>)}</nav>}
    {products.length>0&&<section><h2>{label(locale,"Explore products","ഉൽപ്പന്നങ്ങൾ കാണാം")}</h2><div className="seo-grid">{products.map(p=><ProductCard key={p.id} product={p} locale={locale}/>)}</div></section>}
    {page.kind==="category"&&<section><h2>{label(locale,"Design gallery","ഡിസൈൻ ഗാലറി")}</h2><div className="seo-grid">{galleryFor(page.category).map(p=><article key={p.id} className="seo-card"><div className="photo"><Image src={"/images/"+p.id+".webp"} alt={translate(locale,p.title)} fill sizes="(max-width: 600px) 90vw, 33vw"/></div><h3>{translate(locale,p.title)}</h3><p>{translate(locale,p.desc)}</p></article>)}</div></section>}
  </Shell>;
}
export function InformationSearchPage({locale,slug}:{locale:Locale;slug:InfoSlug}){
  const copy=informationPages[slug];
  return <Shell locale={locale} path={"/"+slug} name={copy.name[locale]}><p>{copy.intro[locale]}</p>{slug==="contact"?<address>{business.name}<br/>{translate(locale,business.address)}<br/><a href={"tel:"+business.tel}>{business.phone}</a></address>:<Link className="text-link" href={localePath(locale,"/furniture")}>{translate(locale,"Explore Furniture")}</Link>}</Shell>;
}
