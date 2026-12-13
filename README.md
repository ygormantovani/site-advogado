# Site institucional para advogado

React + Vite. Todo o conteúdo fica em `src/data/site.js`.

## Executar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
npm run preview  # testa o build
```
Requer Node 18 ou superior.

## Editar os dados
Abra `src/data/site.js` e troque os valores entre `[colchetes]`. Links de contato (WhatsApp, e-mail, Instagram) só aparecem quando preenchidos:
- WhatsApp: número com DDI e DDD, por exemplo `5511999999999`.
- Instagram: URL completa, por exemplo `https://www.instagram.com/usuario`.
- Título, descrição e Open Graph também saem desse arquivo (`seo`). Informe `seo.url` com o domínio final e coloque uma imagem de 1200 × 630 px em `public/og-image.jpg`.

Para outro cliente, basta trocar `site.js`, a foto e `public/og-image.jpg`.

## Trocar a foto
1. Exporte um retrato 4:5 de 800 × 1000 px em WebP ou JPG (idealmente abaixo de 150 KB).
2. Salve em `public/foto-profissional.webp`.
3. Em `site.js`, defina `foto: '/foto-profissional.webp'`. Se a proporção for outra, ajuste `fotoLargura` e `fotoAltura`.

Sem foto, a primeira dobra usa um painel tipográfico com as iniciais e a seção Sobre fica só com texto.

## Publicar na Vercel
1. Envie o projeto para um repositório no GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite (build `npm run build`, saída `dist`). Clique em **Deploy**.

## Revisar antes de publicar
- Nome, número da OAB/UF, cidade e contatos.
- Biografia e informações profissionais: só dados confirmados pelo profissional.
- Áreas de atuação: os textos atuais são exemplos e devem ser trocados pelas áreas reais.
- Frase da primeira dobra e descrição do site (`seo`).
- Se houver título de especialização, inclua apenas com comprovação.
- Conformidade com as regras de publicidade da advocacia (Código de Ética e Provimento 205/2021 do Conselho Federal da OAB).

## Primeira dobra (hero)

- Layout dividido marfim/verde com foto central; textos em `site.hero` e `site.areas` (`src/data/site.js`).
- A foto atual é de banco de imagens (exemplo): troque `site.foto` pela foto real do profissional antes de publicar.
- O número em script ("áreas de atuação") é a quantidade de itens em `site.areas`.
- Fontes do hero: Bodoni Moda, Pinyon Script, Alex Brush e Plus Jakarta Sans.
