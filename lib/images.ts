import {existsSync} from "node:fs";
import {join} from "node:path";
import {photos,photoUrl} from "./content";
export function imageSources(): Record<number,string> {return Object.fromEntries(photos.map(p=>[p.id,existsSync(join(process.cwd(),"public","images",p.id+".webp"))?"/images/"+p.id+".webp":photoUrl(p.id)]));}
