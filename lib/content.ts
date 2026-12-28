const blob = "https://gru12huvu680g56a.public.blob.vercel-storage.com/movimento/desafios";

export const content = {
  nav: [
    { href: "#o-que-e", label: "O que é" },
    { href: "#pilares", label: "Pilares" },
    { href: "#desafios", label: "Desafios" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#como-funciona", label: "Como funciona" },
  ],
  cta: "Quero participar",
  hero: {
    eyebrow: "Para mulheres 40+",
    lead: "Educação em saúde que une conhecimento e prática, com orientação profissional e no ritmo de cada fase da vida.",
    cta: "Quero participar do novo desafio!",
    secondary: "Conhecer os desafios",
  },
  about: {
    title: "Conhecimento e prática para cuidar do corpo com consciência.",
    paragraphs: [
      "O Farol em Movimento é um espaço de educação em saúde para mulheres 40+. Aqui, conhecimento e prática caminham juntos para você cuidar do corpo de forma consciente.",
      "Programas e conteúdos sobre saúde metabólica, alimentação, movimento, autoconsciência e rotina. Sempre com orientação profissional e respeito às diferentes fases da vida.",
      "Desafios e experiências especiais também podem fazer parte dessa jornada.",
    ],
    aside: "É o braço do corpo na família Farol: Espírito, Alma e Corpo.",
  },
  pillars: {
    title: "Cinco jeitos de cuidar de você",
    items: [
      { name: "Saúde metabólica", text: "Entender como o corpo usa energia e o que ajuda a equilibrá-lo." },
      { name: "Alimentação", text: "Comer bem, sem culpa, com informação e escolhas possíveis no dia a dia." },
      { name: "Movimento", text: "Mexer o corpo de um jeito que cabe na sua fase e na sua rotina." },
      { name: "Autoconsciência", text: "Perceber sinais, hábitos e emoções para decidir com clareza." },
      { name: "Rotina", text: "Pequenos hábitos que se sustentam, sem radicalismo." },
    ],
  },
  challenges: {
    title: "Desafios e experiências especiais",
    lead: "Além dos programas e conteúdos, o Farol em Movimento propõe desafios: períodos curtos, com um foco claro e orientação profissional, para colocar o conhecimento em prática.",
    next: {
      label: "Novo desafio | Inscrições gratuitas",
      title: "Desafio 21 em Movimento",
      tagline: "21 dias. 21 minutos. Uma decisão.",
      text: "Uma experiência de 21 dias que une caminhada, conhecimento sobre saúde e metabolismo, construção de hábitos e uma comunidade de mulheres evoluindo juntas.",
      dates: "30/12 a 19/01",
      call: "Não espere o ano mudar para começar a mudar sua vida.",
      cta: "Quero participar",
    },
    past: {
      label: "Experiência já realizada",
      title: "Desafio 15 dias sem açúcar",
      text: "Nossa primeira experiência coletiva de construção de hábitos e escolhas mais conscientes.",
    },
    traits: [
      { title: "Um foco, um período", text: "Você sabe o que está fazendo e por quê." },
      { title: "Orientação profissional", text: "Cada etapa conta com quem entende do tema." },
      { title: "No seu ritmo", text: "Respeito à sua fase da vida, sem cobrança." },
    ],
  },
  testimonials: {
    title: "Quem já viveu",
    lead: "Relatos de mulheres que participaram de um desafio do Farol em Movimento.",
    videos: [
      { label: "Depoimento 1", duration: "43 s", src: `${blob}/mov-1.mp4`, poster: `${blob}/mov-1-poster.webp` },
      { label: "Depoimento 2", duration: "30 s", src: `${blob}/mov-2.mp4`, poster: `${blob}/mov-2-poster.webp` },
      { label: "Depoimento 3", duration: "30 s", src: `${blob}/mov-3.mp4`, poster: `${blob}/mov-3-poster.webp` },
    ],
  },
  steps: {
    title: "Como funciona",
    items: [
      { title: "Fale com a equipe", text: "Mande uma mensagem e conte o que você procura." },
      { title: "Receba orientação", text: "A equipe apresenta o próximo desafio ou programa e tira as suas dúvidas." },
      { title: "Participe com acompanhamento", text: "Viva a experiência com orientação profissional do começo ao fim." },
    ],
  },
  final: {
    title: "Vamos caminhar juntas?",
    text: "Chame a equipe e descubra qual é o próximo passo para você.",
  },
  footer: {
    part: "Parte do Farol · Espírito, Alma e Corpo",
    back: "Conheça o Farol",
  },
} as const;
