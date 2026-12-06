import { catalogue } from "./catalogue";
import { photos } from "./content";
import { siteUrl } from "./seo";
import type { Locale } from "./i18n";

type LocalText = Record<Locale, string>;
type Category = { slug: string; name: LocalText; intro: LocalText; gallery: string; productIds: string[] };
export const searchCategories: Category[] = [
  {slug:"beds", name:{en:"Beds and wooden cots",ml:"കട്ടിലുകളും തടിക്കട്ടിലുകളും"}, intro:{en:"Compare wooden cot designs, cushioned headboards and available size options. Measure your room and mattress before selecting a cot; confirm dimensions and final pricing with the showroom.",ml:"തടിക്കട്ടിലുകളുടെ ഡിസൈനുകളും കുഷ്യൻ ഹെഡ്ബോർഡുകളും വലുപ്പങ്ങളും താരതമ്യം ചെയ്യാം. കട്ടിൽ തിരഞ്ഞെടുക്കുന്നതിന് മുമ്പ് മുറിയുടെയും മെത്തയുടെയും അളവ് നോക്കുക. കൃത്യമായ അളവും അന്തിമ വിലയും ഷോറൂമിൽ അന്വേഷിക്കാം."},gallery:"Beds",productIds:["cushioned-wooden-cot","wooden-cot-collection","wooden-bed"]},
  {slug:"dining-tables",name:{en:"Dining tables and sets",ml:"ഡൈനിംഗ് മേശകളും സെറ്റുകളും"},intro:{en:"Explore glass-top dining furniture and wooden chair designs. Consider the number of seats, room clearance and table dimensions when comparing sets. Ask the showroom about current options.",ml:"ഗ്ലാസ് ടോപ്പുള്ള ഡൈനിംഗ് മേശകളും തടിക്കസേരകളുടെ ഡിസൈനുകളും കാണാം. ഇരിപ്പിടങ്ങളുടെ എണ്ണം, മുറിയിലെ സ്ഥലം, മേശയുടെ അളവ് എന്നിവ പരിഗണിക്കുക. നിലവിലുള്ള ഓപ്ഷനുകൾ ഷോറൂമിൽ അന്വേഷിക്കാം."},gallery:"Dining",productIds:["glass-top-dining-set"]},
  {slug:"sofa-sets",name:{en:"Sofa sets and seating",ml:"സോഫ സെറ്റുകളും ഇരിപ്പിടങ്ങളും"},intro:{en:"Compare teak wood sofa sets and corner seating designs. Check doorway width, seating capacity and living room layout before choosing. Confirm upholstery and delivery options with our team.",ml:"തേക്കുതടിയിലുള്ള സോഫ സെറ്റുകളും കോർണർ സോഫ ഡിസൈനുകളും താരതമ്യം ചെയ്യാം. വാതിലിന്റെ വീതി, ഇരിപ്പിടങ്ങളുടെ എണ്ണം, മുറിയുടെ ക്രമീകരണം എന്നിവ പരിശോധിക്കുക. കുഷ്യന്റെയും ഡെലിവറിയുടെയും വിവരങ്ങൾ ടീമിൽ നിന്ന് ഉറപ്പാക്കാം."},gallery:"Seating",productIds:["teak-wood-sofa-set"]},
  {slug:"bunk-beds",name:{en:"Bunk beds",ml:"ബങ്ക് ബെഡുകൾ"},intro:{en:"Browse ladder, slatted and drawer bunk-bed designs from the showroom gallery. Before choosing, confirm mattress size, guardrails, ladder access, ceiling clearance and suitability with the showroom.",ml:"ഏണിയുള്ളതും സ്ലാറ്റ് ഡിസൈനിലുള്ളതും ഡ്രോയറുകളുള്ളതുമായ ബങ്ക് ബെഡുകൾ ഗാലറിയിൽ കാണാം. തിരഞ്ഞെടുക്കുന്നതിന് മുമ്പ് മെത്തയുടെ അളവ്, സുരക്ഷാ കൈവരി, ഏണി, മുറിയുടെ ഉയരം എന്നിവ ഷോറൂമിൽ ഉറപ്പാക്കുക."},gallery:"Bunk beds",productIds:[]},
];
export const localePath = (locale: Locale, path: string) => locale === "ml" ? "/ml" + (path === "/" ? "" : path) : path;
export const pageLanguages = (path: string) => ({"en-IN":new URL(localePath("en",path),siteUrl).href,"ml-IN":new URL(localePath("ml",path),siteUrl).href,"x-default":new URL(path,siteUrl).href});
export const productPath = (id:string) => "/furniture/product/"+id;
export const categoryPath = (slug:string) => "/furniture/"+slug;
export const informationPages = {
  about:{name:{en:"About Srishty Interiors",ml:"സൃഷ്ടി ഇന്റീരിയേഴ്സിനെക്കുറിച്ച്"},intro:{en:"Srishty Interiors brings furniture and interior design together in Kottapady, Kothamangalam, Ernakulam. Explore designs for your home and discuss your measurements, preferred finishes and budget directly with the team.",ml:"എറണാകുളം ജില്ലയിലെ കോതമംഗലത്തെ കോട്ടപ്പടിയിൽ ഫർണിച്ചറും ഇന്റീരിയർ ഡിസൈനും ഒരുമിച്ച് ഒരുക്കുകയാണ് സൃഷ്ടി ഇന്റീരിയേഴ്സ്. വീടിനനുസരിച്ചുള്ള ഡിസൈനുകൾ കാണാനും അളവുകളും ഫിനിഷും ബജറ്റും ടീമുമായി ചർച്ച ചെയ്യാനും കഴിയും."}},
  contact:{name:{en:"Contact and showroom directions",ml:"ബന്ധപ്പെടാനും ഷോറൂമിലെത്താനും"},intro:{en:"Visit Srishty Interiors in Kottapady P.O., Kothamangalam. Call ahead to confirm visiting hours, current furniture availability and final prices. Use the directions link for the showroom location.",ml:"കോതമംഗലത്തെ കോട്ടപ്പടി പി.ഒയിലാണ് സൃഷ്ടി ഇന്റീരിയേഴ്സ്. സന്ദർശന സമയവും ഫർണിച്ചറുകളുടെ ലഭ്യതയും അന്തിമ വിലയും മുൻകൂട്ടി വിളിച്ച് ഉറപ്പാക്കുക. ഷോറൂമിലെത്താൻ വഴി കാണിക്കുന്ന ലിങ്ക് ഉപയോഗിക്കാം."}},
  "interior-design":{name:{en:"Interior design in Kothamangalam",ml:"കോതമംഗലത്തെ ഇന്റീരിയർ ഡിസൈൻ"},intro:{en:"Share your floor plan, room measurements, photographs and budget to discuss furniture placement, layout and finishes. Let the team know which existing furniture you plan to keep before requesting a proposal.",ml:"ഫ്ലോർ പ്ലാനും മുറിയുടെ അളവുകളും ചിത്രങ്ങളും ബജറ്റും പങ്കുവെച്ച് ഫർണിച്ചർ ക്രമീകരണം, ലേഔട്ട്, ഫിനിഷ് എന്നിവ ചർച്ച ചെയ്യാം. നിലനിർത്താൻ ആഗ്രഹിക്കുന്ന ഫർണിച്ചറുകളുടെ വിവരങ്ങളും ടീമിനെ അറിയിക്കുക."}},
} satisfies Record<string,{name:LocalText;intro:LocalText}>;
export type InfoSlug = keyof typeof informationPages;
export const infoSlugs = Object.keys(informationPages) as InfoSlug[];
export const searchPaths = ["/","/furniture",...searchCategories.map(c=>categoryPath(c.slug)),...catalogue.map(p=>productPath(p.id)),...infoSlugs.map(s=>"/"+s)];
export const furnitureParams = () => [{slug:[]},...searchCategories.map(c=>({slug:[c.slug]})),...catalogue.map(p=>({slug:["product",p.id]}))];
export function resolveFurniture(slug: string[] = []) {
  if(slug.length===0) return {kind:"index" as const};
  if(slug.length===1) {const category=searchCategories.find(c=>c.slug===slug[0]);if(category)return {kind:"category" as const,category};}
  if(slug.length===2&&slug[0]==="product"){const product=catalogue.find(p=>p.id===slug[1]);if(product)return {kind:"product" as const,product};}
  return null;
}
export function galleryFor(category:Category){return photos.filter(p=>p.category===category.gallery);}
export function furnitureCopy(locale:Locale,slug:string[]=[]) {
  const page=resolveFurniture(slug); if(!page)return null;
  const location=locale==="ml"?"കോട്ടപ്പടി, കോതമംഗലം":"Kottapady, Kothamangalam";
  if(page.kind==="category")return {name:page.category.name[locale],intro:page.category.intro[locale],path:categoryPath(page.category.slug)};
  if(page.kind==="product")return {name:page.product.name[locale],intro:page.product.description[locale]+" "+(locale==="ml"?"വിലയും ലഭ്യതയും ഷോറൂമിൽ അന്വേഷിക്കാം. ":"Ask the showroom for final price and availability. ")+location,path:productPath(page.product.id)};
  return {name:locale==="ml"?"ഫർണിച്ചർ കളക്ഷൻ":"Furniture collection in Kothamangalam",intro:locale==="ml"?"കോട്ടപ്പടിയിലെ സൃഷ്ടി ഇന്റീരിയേഴ്സിൽ കട്ടിലുകൾ, സോഫകൾ, ഡൈനിംഗ് സെറ്റുകൾ, ബങ്ക് ബെഡുകൾ എന്നിവയുടെ ഡിസൈനുകളും ലഭ്യമായ ആരംഭ വിലകളും കാണാം.":"Explore beds, wooden cots, sofa sets, dining furniture and bunk-bed designs at Srishty Interiors in Kottapady. Compare starting prices and ask about availability.",path:"/furniture"};
}
