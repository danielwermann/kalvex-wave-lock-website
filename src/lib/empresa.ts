// Dados cadastrais da empresa (cartão CNPJ e contrato social). Altere aqui e o site inteiro acompanha.
export const empresa = {
  fantasia: "KALVEX",
  razaoSocial: "KALVEX COMÉRCIO DE EQUIPAMENTOS DE INFORMÁTICA LTDA",
  cnpj: "70.479.945/0001-13",
  inscricaoEstadual: "26.474.856-5",
  porte: "Empresa de Pequeno Porte (EPP)",
  cnaePrincipal: "47.51-2-01 · Comércio varejista de equipamentos e suprimentos de informática",
  cnaeSecundario: "46.51-6-01 · Comércio atacadista de equipamentos de informática",
  cidade: "Tubarão",
  uf: "SC",
  email: "contato@kalvex.com.br",
  telefone: "(48) 92008-6875",
  whatsappNumero: "5548920086875",
} as const;

export const whatsappUrl = `https://wa.me/${empresa.whatsappNumero}?text=${encodeURIComponent("Olá! Gostaria de pedir um orçamento.")}`;
export const emailUrl = `mailto:${empresa.email}?subject=${encodeURIComponent("Pedido de orçamento")}`;
