export const NOODLES = [
  { id: "sen-lek", label: "เส้นเล็ก", price: 10, img: "/images/noodles/sen-lek.jpg" },
  { id: "sen-yai", label: "เส้นใหญ่", price: 10, img: "/images/noodles/sen-yai.jpg" },
  { id: "ba-mee", label: "บะหมี่", price: 12, img: "/images/noodles/ba-mee.jpg" },
  { id: "woon-sen", label: "วุ้นเส้น", price: 12, img: "/images/noodles/woon-sen.jpg" },
] as const;
export const PROTEINS = [
  { id: "pork", label: "หมู", price: 25, img: "/images/proteins/pork.jpg" },
  { id: "meatball", label: "ลูกชิ้นหมู", price: 22, img: "/images/proteins/meatball.jpg" },
  { id: "pork-liver", label: "ตับหมู", price: 28, img: "/images/proteins/pork-liver.jpg" },
  { id: "mixed", label: "รวมมิตร", price: 32, img: "/images/proteins/mixed.jpg" },
] as const;
export const BROTHS = [
  { id: "clear", label: "น้ำใส", price: 0, img: "/images/broths/clear.jpg" },
  { id: "tom-yum", label: "ต้มยำ", price: 5, img: "/images/broths/tom-yum.jpg" },
  { id: "nam-tok", label: "น้ำตก", price: 5, img: "/images/broths/nam-tok.jpg" },
  { id: "dry", label: "แห้ง", price: 0, img: "/images/broths/dry.jpg" },
] as const;
export const TOPPINGS = [
  { id: "crackling", label: "กากหมู", price: 7 },
  { id: "extra-meat", label: "หมูเพิ่ม", price: 12 },
  { id: "egg", label: "ไข่ต้ม", price: 10 },
  { id: "veg", label: "ผักเพิ่ม", price: 5 },
] as const;