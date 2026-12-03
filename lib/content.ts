export const business = {name:"Srishty Interiors", phone:"+91 8547205939", tel:"+918547205939", address:"Kottapady P.O., Kothamangalam, Ernakulam District, Kerala, India.", maps:"https://maps.app.goo.gl/fRv7JPyFhAcWp5bK9?g_st=ic"};
export const nav = [{"label": "Home", "id": "home"}, {"label": "Furniture", "id": "furniture"}, {"label": "Offers", "id": "offers"}, {"label": "Interior Works", "id": "interiors"}, {"label": "Gallery", "id": "gallery"}, {"label": "About", "id": "about"}, {"label": "Contact", "id": "contact"}];
export const whatsapp = (message = "Hello Srishty Interiors, I would like to know more about your furniture and interior design services.") => "https://wa.me/918547205939?text="+encodeURIComponent(message);
export const photos = [
  {
    "id": "furniture/slatted-dining-set",
    "title": "Slatted dining set",
    "category": "Dining",
    "alt": "Slatted dining set. A rectangular dining table paired with tall slatted chairs.",
    "desc": "A rectangular dining table paired with tall slatted chairs."
  },
  {
    "id": "furniture/corner-lounge-set",
    "title": "Corner lounge set",
    "category": "Seating",
    "alt": "Corner lounge set. Dark seat cushions wrap around this angular corner arrangement.",
    "desc": "Dark seat cushions wrap around this angular corner arrangement."
  },
  {
    "id": "furniture/panelled-double-bed",
    "title": "Panelled double bed",
    "category": "Beds",
    "alt": "Panelled double bed. Framed panels give the headboard and footboard a matching finish.",
    "desc": "Framed panels give the headboard and footboard a matching finish."
  },
  {
    "id": "furniture/ladder-bunk-bed",
    "title": "Ladder bunk bed",
    "category": "Bunk beds",
    "alt": "Ladder bunk bed. Two sleeping levels share a compact footprint with an angled ladder.",
    "desc": "Two sleeping levels share a compact footprint with an angled ladder."
  },
  {
    "id": "furniture/rounded-accent-table",
    "title": "Rounded accent table",
    "category": "Tables",
    "alt": "Rounded accent table. A dark inset top follows the curved outline of the frame.",
    "desc": "A dark inset top follows the curved outline of the frame."
  },
  {
    "id": "furniture/high-back-dining-chairs",
    "title": "High-back dining chairs",
    "category": "Dining",
    "alt": "High-back dining chairs. Open backs and shaped rails let light through the chair set.",
    "desc": "Open backs and shaped rails let light through the chair set."
  },
  {
    "id": "furniture/cushioned-living-room-set",
    "title": "Cushioned living room set",
    "category": "Seating",
    "alt": "Cushioned living room set. Patterned cushions bring colour to the matching seats and table.",
    "desc": "Patterned cushions bring colour to the matching seats and table."
  },
  {
    "id": "furniture/arched-panel-bed",
    "title": "Arched panel bed",
    "category": "Beds",
    "alt": "Arched panel bed. A curved headboard frames a fan-shaped central panel.",
    "desc": "A curved headboard frames a fan-shaped central panel."
  },
  {
    "id": "furniture/dark-slat-bunk-bed",
    "title": "Dark slat bunk bed",
    "category": "Bunk beds",
    "alt": "Dark slat bunk bed. Dark rails frame two stacked sleeping spaces.",
    "desc": "Dark rails frame two stacked sleeping spaces."
  },
  {
    "id": "furniture/shelf-headboard-bed",
    "title": "Shelf headboard bed",
    "category": "Beds",
    "alt": "Shelf headboard bed. An open shelf sits within the rectangular headboard.",
    "desc": "An open shelf sits within the rectangular headboard."
  },
  {
    "id": "furniture/grey-corner-seating",
    "title": "Grey corner seating",
    "category": "Seating",
    "alt": "Grey corner seating. Grey cushions line a corner frame with open slatted sides.",
    "desc": "Grey cushions line a corner frame with open slatted sides."
  },
  {
    "id": "furniture/drawer-bunk-bed",
    "title": "Drawer bunk bed",
    "category": "Bunk beds",
    "alt": "Drawer bunk bed. Low drawers sit beneath the lower sleeping platform.",
    "desc": "Low drawers sit beneath the lower sleeping platform."
  }
];
export type Photo = (typeof photos)[number];
export const categories = [...new Set(photos.map(photo => photo.category))];
