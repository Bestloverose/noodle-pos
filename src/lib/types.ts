export type DineMode = "dine-in" | "take-away";
export type ItemInput = { noodle?:string; protein?:string; broth?:string; toppings:string[]; qty:number; note:string; };
export type CartItem = ItemInput & { id:string; unitPrice:number; lineTotal:number; createdAt:number; };
export type SavedOrder = { id:string; createdAt:number; mode:DineMode; items:CartItem[]; grandTotal:number; queueNo?:string; };
