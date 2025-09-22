import { BROTHS, NOODLES, PROTEINS, TOPPINGS } from "../data/menu"; import type { ItemInput } from "./types";
const map = <T extends {id:string}>(a:readonly T[])=>Object.fromEntries(a.map(x=>[x.id,x]));
const MNO=map(NOODLES), MPR=map(PROTEINS), MBR=map(BROTHS), MTP=map(TOPPINGS);
export function calcUnitPrice(f:ItemInput){ let s=0; if(f.noodle) s+= (MNO as any)[f.noodle]?.price||0; if(f.protein) s+=(MPR as any)[f.protein]?.price||0; if(f.broth) s+=(MBR as any)[f.broth]?.price||0; for(const t of f.toppings) s+=(MTP as any)[t]?.price||0; return s; }