# Portfólio de Diego Andrade

Meu portfólio de desenvolvedor front-end: uma página de apresentação com seções de sobre, projetos e contato, e uma página própria para cada projeto. O visual é editorial, com serifa nos títulos, fonte mono nos detalhes e um terracota como cor de assinatura sobre um fundo bege.

**Ver o site no ar →** [diegoandradelr.vercel.app](https://diegoandradelr.vercel.app)

![Prévia do portfólio: logo DA, nome Diego Andrade e o cargo de desenvolvedor front-end](public/og-image.png)

## Funcionalidades

- Página inicial com Hero, Sobre, Trabalho selecionado e Contato
- Uma página para cada projeto, em `/projects/:slug`, com descrição, tecnologias e links
- Menu que leva direto para cada seção, inclusive a partir de outra página
- Página 404 própria, também para projetos que não existem
- Título da aba diferente em cada página
- Seções que aparecem suavemente ao rolar a página
- Layout responsivo, testado a partir de 320px de largura
- Prévia de compartilhamento (Open Graph) para LinkedIn, WhatsApp e Slack

## Acessibilidade

A acessibilidade foi pensada junto com cada parte do site:

- Links e botões de verdade, que funcionam só com o teclado, com um contorno de foco visível na cor da marca
- Nomes acessíveis que começam com o texto que aparece na tela (regra *Label in Name*, do WCAG)
- Setas e asteriscos decorativos escondidos dos leitores de tela com `aria-hidden`
- Áreas de toque de pelo menos 44px nos links
- Contraste de cores conferido com o axe e o Lighthouse
- As animações de entrada respeitam o "reduzir movimento" do sistema (`prefers-reduced-motion`)

## Decisões técnicas

- **Rotas com React Router 7.** Como o site é uma aplicação de página única, o `vercel.json` devolve o `index.html` para qualquer endereço. Sem isso, atualizar a página de um projeto daria 404.
- **Menu entre rotas.** Os links do menu são `/#about`, `/#projects` e `/#contact`, e a página inicial rola até a seção certa. Usei `offsetTop` em vez de `scrollIntoView`, porque o `scrollIntoView` considera o deslocamento da animação de entrada e deixava o título da seção cortado.
- **Rolar para o topo só quando faz sentido.** O componente `ScrollToTop` usa `useNavigationType` para voltar ao topo ao abrir uma página nova, mas não ao usar o botão Voltar do navegador nem ao ir para uma âncora.
- **Título por página.** Cada página declara o próprio `<title>`, e o React 19 o move para o `<head>`.
- **Efeito de entrada num lugar só.** O hook `useScrollReveal` usa `IntersectionObserver`, e o CSS do efeito (inclusive o `prefers-reduced-motion`) vive em `styles/reveal.module.css`, usado por todas as seções.
- **Dados separados da interface.** Os projetos ficam em `data/projects.js`, e `ProjectRow` e `TechList` são reaproveitados na lista e na página do projeto.
- **Só as fontes que uso.** O `index.html` carrega apenas os pesos e estilos que o CSS realmente usa, o que deixa o carregamento mais leve.

## Desafios e aprendizados

- **Um espaço vazio no Hero do celular.** No layout em coluna, o `flex-basis` passa a valer como altura. Corrigi com `flex: none` na versão para telas pequenas.
- **Seção cortada ao navegar pelo menu.** O `scrollIntoView` considerava o `translateY` da animação de entrada. Passei a calcular a posição com `offsetTop`, e coloquei o `key` da navegação nas dependências do efeito para o mesmo link funcionar mais de uma vez.
- **Texto do link diferente do nome acessível.** O `aria-label` "Ver Projeto ao vivo" quebrava a regra *Label in Name*. O nome acessível agora começa com o texto visível: "Ver ao vivo: Projeto".
- **Cache do favicon.** O navegador guardava o ícone antigo, e foi preciso um refresh forçado para ver o novo.

## Tecnologias

- React 19
- React Router 7
- Vite
- CSS Modules
- ESLint
- Publicado na Vercel

## Como rodar no seu computador

```bash
git clone https://github.com/diegoandradelr/diego-portfolio.git
cd diego-portfolio
npm install
npm run dev
```

Outros comandos:

```bash
npm run build    # gera a versão de produção em dist/
npm run preview  # abre a versão de produção localmente
npm run lint     # confere o código com o ESLint
```

## Estrutura de pastas

```
src/
├── assets/       foto, logo e imagens dos projetos
├── components/   componentes reutilizáveis, um por pasta
├── data/         lista de projetos
├── hooks/        useScrollReveal
├── pages/        Home, ProjectDetail e NotFound
├── sections/     Hero, About, Projects e Contact
└── styles/       estilos compartilhados (efeito de entrada)
```

## Autor

Feito por Diego Andrade. [GitHub](https://github.com/diegoandradelr) · [LinkedIn](https://linkedin.com/in/diegoandradelr)
