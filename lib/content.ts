export const business = {name:"Srishty Interiors", phone:"+91 8547205939", tel:"+918547205939", address:"Kottapady P.O., Kothamangalam, Ernakulam District, Kerala, India.", maps:"https://maps.app.goo.gl/fRv7JPyFhAcWp5bK9?g_st=ic"};
export const nav = [{label:"Home",id:"home"},{label:"About",id:"about"},{label:"Services",id:"services"},{label:"Gallery",id:"gallery"},{label:"Contact",id:"contact"}];
export const whatsapp = (message = "Hello Srishty Interiors, I would like to know more about your furniture and interior design services.") => "https://wa.me/918547205939?text="+encodeURIComponent(message);
export const photos = [
{id:20337842,title:"A quieter kind of living",category:"Living Spaces",alt:"Soft ivory sofa and wooden chair in a contemporary living room"},
{id:8251244,title:"The warmth of timber",category:"Furniture",alt:"Natural wood chair and cabinet with a decorative vase"},
{id:6284232,title:"Restful retreats",category:"Bedroom",alt:"Soft bedding and wood panelling in a minimalist bedroom"},
{id:31238725,title:"Everyday rituals",category:"Kitchen",alt:"Wooden kitchen cabinets with light countertops"},
{id:8251239,title:"Quiet craftsmanship",category:"Furniture",alt:"Wooden chair in a Japandi-inspired setting"},
{id:7512046,title:"A sense of belonging",category:"Interiors",alt:"Contemporary living room with beige decor and wood flooring"},
{id:9877334,title:"Natural material palette",category:"Kitchen",alt:"Sunlit kitchen with warm wooden cabinetry"},
{id:18470963,title:"Room to unwind",category:"Living Spaces",alt:"Modern living room with beige furniture"}
] as const;
export type Photo = (typeof photos)[number];
export function photoUrl(id:number){return "https://images.pexels.com/photos/"+id+"/pexels-photo-"+id+".jpeg?auto=compress&cs=tinysrgb&w=1800";}
export const services = [
{title:"Furniture & joinery",desc:"Explore furniture ideas with natural materials, balanced proportions and practical details.",photo:photos[1]},
{title:"Living & bedroom interiors",desc:"Discover inviting spaces shaped around everyday living and restful moments.",photo:photos[2]},
{title:"Kitchens & storage",desc:"Discuss ideas for considered layouts, cabinetry and better use of space.",photo:photos[3]}
];
