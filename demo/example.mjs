import { compareOffers } from "./compare.mjs";

const target = { brand: "Example", model: "X1", variant: "128GB", currency: "ILS" };
const offers = [
  { ...target, retailer: "Shop A", price: 150 },
  { ...target, retailer: "Shop B", price: 110 },
  { ...target, retailer: "Shop C", variant: "256GB", price: 90 },
  { ...target, retailer: "Shop D", variant: "", price: 85 },
];
console.log(JSON.stringify(compareOffers(target, offers), null, 2));
