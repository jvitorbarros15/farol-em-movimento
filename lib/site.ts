export const siteTitle = "Farol em Movimento · Cuidar do corpo também é cuidar da alma";
export const siteDescription =
  "Farol em Movimento: educação em saúde para mulheres 40+. Programas, conteúdos e desafios sobre saúde metabólica, alimentação, movimento, autoconsciência e rotina, com orientação profissional.";

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
