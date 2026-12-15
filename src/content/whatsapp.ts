// Per-page WhatsApp button text and ready message (owner checklist, section هـ).
// Edit the wording here. Paths are without the /en prefix. The longest
// matching path wins; anything unmatched uses the "/services" entry.
import { CONTACT } from '../data/assets.ts';

type Entry = { label: { ar: string; en: string }; message: { ar: string; en: string } };

export const WHATSAPP_BY_PAGE: Record<string, Entry> = {
  '/': {
    label: { ar: 'تواصل معنا على واتساب', en: 'Chat with us on WhatsApp' },
    message: { ar: 'مرحباً، أبغى أستورد من الصين', en: 'Hello, I want to import from China' },
  },
  '/services/one-stop-solution': {
    label: { ar: 'ابدأ مشروعك معنا', en: 'Start your project with us' },
    message: { ar: 'مرحباً، عندي فكرة مشروع وأبغى استشارة', en: 'Hello, I have a project idea and would like advice' },
  },
  '/who-we-serve': {
    label: { ar: 'اطلب عرض حاوية', en: 'Request a container quote' },
    message: { ar: 'مرحباً، أبغى عرض سعر لحاوية كاملة', en: 'Hello, I would like a quote for a full container' },
  },
  '/services/build-your-home-from-china': {
    label: { ar: 'أرسل مخطط بيتك', en: 'Send your house plan' },
    message: { ar: 'مرحباً، أبغى عرض سعر لمواد بناء بيت', en: 'Hello, I would like a quote for building materials for a house' },
  },
  '/services': {
    label: { ar: 'اطلب عرض سعر', en: 'Request a quote' },
    message: { ar: 'مرحباً، أبغى عرض سعر لمنتج', en: 'Hello, I would like a quote for a product' },
  },
  '/services/brand-registration-china': {
    label: { ar: 'اسأل عن شهادة منتجك', en: 'Ask about your product certificate' },
    message: { ar: 'مرحباً، أبغى أعرف الشهادات المطلوبة لمنتجي', en: 'Hello, I want to know which certificates my product needs' },
  },
  '/services/certificates-customs-payments': {
    label: { ar: 'اسأل عن شهادة منتجك', en: 'Ask about your product certificate' },
    message: { ar: 'مرحباً، أبغى أعرف الشهادات المطلوبة لمنتجي', en: 'Hello, I want to know which certificates my product needs' },
  },
  '/services/canton-fair-china-services': {
    label: { ar: 'احجز مرافقة', en: 'Book an escort' },
    message: { ar: 'مرحباً، أنا جاي جوانزو وأبغى مرافقة', en: 'Hello, I am coming to Guangzhou and would like an escort' },
  },
};

export function whatsappForPath(basePath: string, lang: 'ar' | 'en'): { label: string; href: string } {
  const keys = Object.keys(WHATSAPP_BY_PAGE).sort((a, b) => b.length - a.length);
  const key = keys.find((k) => (k === '/' ? basePath === '/' : basePath === k || basePath.startsWith(`${k}/`))) || '/services';
  const entry = WHATSAPP_BY_PAGE[key];
  const source = lang === 'ar' ? '• المصدر:' : '• Source:';
  const text = `${entry.message[lang]}\n${source} ${lang === "ar" ? "موقع حول العالم" : "Around Global website"}`;
  return { label: entry.label[lang], href: `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(text)}` };
}
