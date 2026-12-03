// Blocos da prova objetiva (Edital nº 02/2026): 50 questões, 5 alternativas, 3 horas.
export const PROVA = { questoes: 50, minutos: 180 };

// Simulados oficiais (versões de 50 questões). As que ainda não têm questões aparecem como "Em breve".
export const VERSOES = 5;

export const BLOCOS = [
  { id: "pt",  nome: "Língua Portuguesa",               curto: "Português",     questoes: 12, mods: [1], cor: "#178A47" },
  { id: "mat", nome: "Matemática e Raciocínio Lógico",  curto: "Matemática",    questoes: 6,  mods: [2, 3], cor: "#1E6FC0" },
  { id: "leg", nome: "Legislação Municipal",            curto: "Leg. Municipal", questoes: 2,  mods: [4], cor: "#E07A12" },
  { id: "esp", nome: "Conhecimentos Específicos",       curto: "Específicos",   questoes: 30, mods: [5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21], cor: "#7A4CC2" }
];

export const blocoDoModulo = n => BLOCOS.find(b => b.mods.includes(n));
