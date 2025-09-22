import { startOfTodayEpoch } from "../utils"; import type { SavedOrder } from "../types";
export interface DataAdapter{ saveOrder(order:Omit<SavedOrder,'id'>):Promise<SavedOrder>; listTodayOrders():Promise<SavedOrder[]>; }
export class LocalAdapter implements DataAdapter{
  key='noodle-orders';
  async saveOrder(order:Omit<SavedOrder,'id'>){ const all=this._read(); const saved:SavedOrder={...order,id:crypto.randomUUID()}; all.push(saved);
    localStorage.setItem(this.key, JSON.stringify(all)); return saved; }
  async listTodayOrders(){ const all=this._read(); const from=startOfTodayEpoch(); return all.filter(o=>o.createdAt>=from); }
  _read():SavedOrder[]{ try{return JSON.parse(localStorage.getItem(this.key)||'[]')}catch{return[]} }
}