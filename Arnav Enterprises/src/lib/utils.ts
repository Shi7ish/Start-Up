import { companyConfig as c } from '../config/companyConfig';

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const waLink = (message: string) =>
  `https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(message)}`;
export const surveyMessage = `Hi ${c.companyName}, I would like to book a free site survey in ${c.city}.`;
