import {mkdir,writeFile} from "node:fs/promises";
import sharp from "sharp";
const ids=[20337842,8251244,6284232,31238725,8251239,7512046,9877334,18470963];
await mkdir("public/images",{recursive:true});
for(const id of ids){const response=await fetch("https://images.pexels.com/photos/"+id+"/pexels-photo-"+id+".jpeg?auto=compress&cs=tinysrgb&w=1800",{signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error("Photo "+id+": "+response.status);await writeFile("public/images/"+id+".webp",await sharp(Buffer.from(await response.arrayBuffer())).resize({width:1800,withoutEnlargement:true}).webp({quality:82}).toBuffer());console.log("Saved",id);}
