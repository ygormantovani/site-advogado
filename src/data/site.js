// Único arquivo a editar para reutilizar o projeto com outro cliente.
// Valores entre [colchetes] são placeholders: links de contato só aparecem quando preenchidos.
export const site = {
  nome: '[NOME DO ADVOGADO OU ESCRITÓRIO]',
  oab: '[OAB/UF E NÚMERO]',
  cidade: '[CIDADE/UF]',
  frase: 'Orientação jurídica com clareza, atenção a cada situação e linguagem que você entende.',

  bio: ['[TEXTO DA BIOGRAFIA: formação, trajetória e forma de atendimento, apenas com informações confirmadas.]'],
  informacoes: [{ rotulo: 'Formação', valor: '[FORMAÇÃO ACADÊMICA CONFIRMADA]' }],

  // EXEMPLOS: substitua pelas áreas em que o profissional realmente atua.
  areas: [
    { nome: 'Família e sucessões', descricao: 'Divórcio, guarda, pensão alimentícia, inventário e partilha de bens.' },
    { nome: 'Direito do consumidor', descricao: 'Cobranças indevidas, problemas com produtos e serviços, cancelamento de contratos e negativação irregular.' },
    { nome: 'Direito do trabalho', descricao: 'Dúvidas e conflitos sobre rescisão, verbas, jornada e outros direitos da relação de trabalho.' },
    { nome: 'Direito previdenciário', descricao: 'Aposentadorias, auxílios e pensões: análise de benefícios do INSS e acompanhamento de pedidos.' },
    { nome: 'Imóveis e contratos', descricao: 'Compra, venda e locação de imóveis, regularização e conflitos de posse.' },
    { nome: 'Direito empresarial', descricao: 'Contratos, abertura e organização de empresas e orientação jurídica no dia a dia do negócio.' },
  ],

  // Contato: preencha apenas o que existir. Itens com [colchetes] não geram link.
  whatsapp: '[NÚMERO COM DDI E DDD, ex.: 5511999999999]',
  email: '[E-MAIL]',
  instagram: '[URL DO INSTAGRAM PROFISSIONAL]',
  mensagemWhatsapp: 'Olá, gostaria de informações sobre o atendimento.',

  // Foto: coloque o arquivo em /public e informe o caminho (ex.: '/foto-profissional.webp').
  // Exporte em 800 × 1000 px (retrato 4:5); se mudar a proporção, ajuste as medidas abaixo.
  foto: '[CAMINHO DA FOTO, ex.: /foto-profissional.webp]',
  fotoLargura: 800,
  fotoAltura: 1000,

  seo: {
    titulo: '[NOME] | Advogado em [CIDADE/UF]',
    descricao: 'Atendimento jurídico em [CIDADE/UF]. Conheça as áreas de atuação e entre em contato pelo WhatsApp ou e-mail.',
    url: '[URL DO SITE, ex.: https://www.exemplo.com.br]',
    imagem: '/og-image.jpg', // 1200 × 630 px em /public
  },
};
