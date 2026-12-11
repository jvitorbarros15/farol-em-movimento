export const instagramUrl = "https://www.instagram.com/joanabarrosgestao/";
export const instagramHandle = "@joanabarrosgestao";

const whatsappMessage = "Olá! Quero saber mais sobre o Farol em Movimento.";
const defaultFarolUrl = "https://farol-ruby.vercel.app";
export const clubeUrl = "https://clube-farol-demo.vercel.app";

export function whatsappUrl(raw: string | undefined): string | null {
  const digits = (raw ?? "").replace(/[\s()+.-]/g, "");
  if (!/^\d{10,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage)}`;
}

export function ctaUrl(): string {
  return whatsappUrl(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) ?? instagramUrl;
}

export function farolUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_FAROL_URL?.trim();
  return (explicit || defaultFarolUrl).replace(/\/+$/, "");
}
