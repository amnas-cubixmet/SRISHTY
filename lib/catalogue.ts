import { whatsapp } from "./content";
import type { Locale } from "./i18n";

type LocalText = Record<Locale,string>;
type PriceVariant = {name:LocalText; price:number};
type Product = {id:string; name:LocalText; category:LocalText; description:LocalText; price?:number; variants?:PriceVariant[]};
export const catalogue: Product[] = [
  {id:"cushioned-wooden-cot",name:{en:"Cushioned Wooden Cot",ml:"കുഷ്യനുള്ള തടിക്കട്ടിൽ"},category:{en:"Beds",ml:"കട്ടിലുകൾ"},description:{en:"Wooden cot with a cushioned headboard.",ml:"കുഷ്യൻ ഹെഡ്ബോർഡുള്ള തടിക്കട്ടിൽ."},price:10999},
  {id:"glass-top-dining-set",name:{en:"Glass Top Dining Set",ml:"ഗ്ലാസ് ടോപ്പുള്ള ഡൈനിംഗ് സെറ്റ്"},category:{en:"Dining",ml:"ഡൈനിംഗ്"},description:{en:"Glass-top dining table with matching wooden chairs.",ml:"ഗ്ലാസ് ടോപ്പുള്ള ഡൈനിംഗ് മേശയും തടിക്കസേരകളും."},price:16000},
  {id:"wooden-cot-collection",name:{en:"Wooden Cot Collection",ml:"തടിക്കട്ടിലുകളുടെ കളക്ഷൻ"},category:{en:"Beds",ml:"കട്ടിലുകൾ"},description:{en:"Choose a cot size. The photo is a collection reference; confirm the design and dimensions before ordering.",ml:"ആവശ്യമുള്ള കട്ടിലിന്റെ വലുപ്പം തിരഞ്ഞെടുക്കാം. ചിത്രം കളക്ഷന്റെ മാതൃകയാണ്; ഓർഡർ ചെയ്യുന്നതിന് മുമ്പ് ഡിസൈനും അളവും ഉറപ്പാക്കുക."},variants:[
    {name:{en:"Hostel Cot",ml:"ഹോസ്റ്റൽ കട്ടിൽ"},price:3700},
    {name:{en:"Single Cot",ml:"സിംഗിൾ കട്ടിൽ"},price:4500},
    {name:{en:"Double Cot",ml:"ഡബിൾ കട്ടിൽ"},price:5500},
    {name:{en:"Family Cot",ml:"ഫാമിലി കട്ടിൽ"},price:6500},
    {name:{en:"King Size Cot",ml:"കിംഗ് സൈസ് കട്ടിൽ"},price:7500},
  ]},
  {id:"teak-wood-sofa-set",name:{en:"Teak Wood Sofa Set",ml:"തേക്കുതടിയിലുള്ള സോഫ സെറ്റ്"},category:{en:"Sofa & Seating",ml:"സോഫകളും ഇരിപ്പിടങ്ങളും"},description:{en:"1+1+3 sofa set + tea table. Kerala-wide delivery available.",ml:"1+1+3 സോഫ സെറ്റ് + ടീപോയ്. കേരളത്തിലുടനീളം ഡെലിവറി ലഭ്യമാണ്."},price:24999},
  {id:"wooden-bed",name:{en:"Wooden Bed",ml:"തടിക്കട്ടിൽ"},category:{en:"Beds",ml:"കട്ടിലുകൾ"},description:{en:"Wooden bed with a decorative panel design.",ml:"അലങ്കാര പാനൽ ഡിസൈനുള്ള തടിക്കട്ടിൽ."},price:13999},
];
export const formatPrice = (price:number) => "₹"+price.toLocaleString("en-IN");
export function catalogueEnquiry(locale:Locale,name:string,price:number) {
  return whatsapp(locale==="ml"
    ? "ഹലോ, സൃഷ്ടി ഇന്റീരിയേഴ്സ്. "+formatPrice(price)+" മുതൽ വിലയുള്ള "+name+" വാങ്ങാൻ താൽപര്യമുണ്ട്. കൂടുതൽ വിവരങ്ങളും ലഭ്യതയും അറിയിക്കാമോ?"
    : "Hello Srishty Interiors, I am interested in the "+name+" starting from "+formatPrice(price)+". Please share more details and availability.");
}
