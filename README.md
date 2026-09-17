================================================================================
                    MEGATECNOLOGIA — MODERN 2026
        Uma releitura visual moderna da homepage da Megatecnologia.
================================================================================

Glassmorphism, animações suaves, scroll reveal, tipografia moderna e
responsividade real — mantendo 100% da identidade visual original.

--------------------------------------------------------------------------------
BADGES
--------------------------------------------------------------------------------

HTML5       → https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
CSS3        → https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
JavaScript  → https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
License     → https://img.shields.io/badge/license-MIT-1d5e7e?style=for-the-badge
Status      → https://img.shields.io/badge/status-ativo-f39200?style=for-the-badge

Links úteis:
  🌐 Ver site      → https://megatecnologia.com.br
  🐛 Reportar bug  → /issues
  ✨ Sugerir feature → /issues

================================================================================
📖 SOBRE O PROJETO
================================================================================

Este projeto é uma camada visual moderna aplicada à homepage da Megatecnologia,
empresa gaúcha especializada em software por cocriação para os setores de
Energia e Agronegócios.

O objetivo foi atualizar a linguagem visual sem quebrar o sistema legado —
mantendo URLs, scripts, assets e funcionalidades — enquanto se entrega uma
experiência de 2026: animações suaves, hierarquia clara, tipografia moderna
e responsividade real.

  > "Animação boa é aquela que você percebe sem perceber."

================================================================================
✨ FEATURES
================================================================================

- 🎨 Design system com CSS variables — cores, raios, sombras e transições centralizados
- 🌊 Glassmorphism no header e nos cards de pilar
- 🎬 Scroll reveal com IntersectionObserver (com fallback)
- 🧭 Navegação ativa conforme a seção visível na tela
- 📱 Menu mobile com hamburger animado e painel lateral
- 🖱️ Scroll suave com compensação da altura do header
- 💎 Microinterações em botões, cards, ícones e links
- 🏷️ Destaque SILAS — produto principal com logo estilizado em SVG/CSS
- 🍪 Banner de cookies com localStorage
- ♿ Acessibilidade — prefers-reduced-motion, foco visível, ARIA, Escape fecha menu
- 📅 Ano automático no footer
- ⚡ Zero dependências — HTML, CSS e JS puros

================================================================================
🛠️ STACK
================================================================================

| Camada         | Tecnologia                                                       |
|----------------|------------------------------------------------------------------|
| Estrutura      | HTML5 semântico                                                  |
| Estilo         | CSS3 (Grid, Flexbox, Custom Properties, backdrop-filter)         |
| Comportamento  | JavaScript ES2020+ (Vanilla)                                     |
| Tipografia     | Inter — https://fonts.google.com/specimen/Inter                  |
| Animações      | CSS Transitions + IntersectionObserver                           |

================================================================================
📁 ESTRUTURA
================================================================================

megatecnologia-modern-2026/
├── index.html          → Estrutura completa da homepage
├── style.css           → Camada visual moderna (design system)
├── script.js           → Menu mobile, reveal, cookies, navegação ativa
└── README.md           → Você está aqui

================================================================================
🚀 COMO USAR
================================================================================

1. Clone o repositório
----------------------

  git clone https://github.com/seu-usuario/megatecnologia-modern-2026.git
  cd megatecnologia-modern-2026

2. Abra no navegador
--------------------

Basta abrir o index.html — não há build, bundler ou dependências.

  Opcional: servir localmente

    npx serve .
    # ou
    python -m http.server 8000

3. Integração com o sistema atual
---------------------------------

O HTML foi construído para conviver com o sistema legado da Megatecnologia.
Para integrar:

  1. Faça backup do template atual
  2. Substitua o <head> mantendo os links para css/estilo.css, svg.css,
     botoes.css etc.
  3. Adicione o link para style.css POR ÚLTIMO (para sobrescrever)
  4. Substitua o <body> pela nova estrutura
  5. Mantenha os <script> legados ANTES do script.js

  ⚠️  IMPORTANTE: o site original usa Prototype, Scriptaculous, SVGInject e
      scripts próprios. Este projeto NÃO os remove — apenas adiciona uma
      camada visual por cima.

================================================================================
🎨 DESIGN SYSTEM
================================================================================

CORES
-----

  Token                 | Valor     | Uso
  ----------------------|-----------|------------------------------
  --azul-principal      | #1d5e7e   | Base institucional
  --azul-secundario     | #4691dd   | Gradientes e destaques
  --azul-escuro         | #364678   | Botão "Acesso Megatecnologia"
  --laranja             | #f39200   | CTAs e kickers
  --laranja-claro       | #ffb03a   | Hover dos CTAs
  --preto               | #0b1220   | Footer e contraste

TIPOGRAFIA
----------

  Família: Inter
  Pesos:   300 · 400 · 500 · 600 · 700 · 800
  Escala:  clamp() para títulos fluidos

ESPAÇAMENTO & RAIOS
-------------------

  --radius-sm: 10px;
  --radius-md: 18px;
  --radius-lg: 28px;
  --container: min(1180px, calc(100% - 40px));

================================================================================
🧩 ESTRUTURA DA HOMEPAGE
================================================================================

  Seção         | Descrição
  --------------|-------------------------------------------------------
  Header        | Navbar fixa, translúcida ao rolar, botão "Área do cliente"
  Hero          | Gradiente azul, orbs animados, grid, stats e CTAs
  Pilares       | 4 cards: Customização, Parceria, Versatilidade, Eficiência
  Diferencial   | Lista numerada com 6 itens sobre fundo azul escuro
  Benefícios    | Layout editorial (imagem + lista com checks)
  Soluções      | Destaque SILAS + 2 cards: Energia e Agronegócio
  Clientes      | Grid com logos em grayscale → colorido no hover
  CTA           | Faixa azul com botão de contato
  Footer        | Marca, contato, barra de acesso e links legais
  Cookies       | Banner com localStorage

================================================================================
♿ ACESSIBILIDADE
================================================================================

- [x] prefers-reduced-motion respeitado
- [x] :focus-visible com outline laranja
- [x] ARIA (aria-expanded, aria-controls, aria-label)
- [x] Navegação por teclado (Escape fecha o menu)
- [x] Contraste adequado (WCAG AA)
- [x] Estrutura semântica (header, main, section, footer)

================================================================================
📱 RESPONSIVIDADE
================================================================================

  Breakpoint | Ajustes
  -----------|----------------------------------------------------------
  > 1024px   | Layout completo com grids de 4 colunas
  ≤ 1024px   | Grids viram 2 colunas, layouts lado a lado empilham
  ≤ 900px    | Menu hamburger ativo, navegação vira painel lateral
  ≤ 700px    | Bloco SILAS reduz padding, barra de acesso empilha
  ≤ 600px    | Tudo em 1 coluna, botões full width, footer empilhado

================================================================================
🧠 DECISÕES TÉCNICAS
================================================================================

- Sem frameworks — HTML/CSS/JS puros para máxima compatibilidade com o sistema legado
- CSS variables — facilita theming e manutenção
- IntersectionObserver — animações performáticas (sem scroll listener pesado)
- will-change aplicado apenas no .reveal — evita uso desnecessário de GPU
- Fallback para navegadores sem IntersectionObserver
- passive: true em listeners de scroll

================================================================================
🗺️ ROADMAP
================================================================================

- [x] Header moderno com botão "Área do cliente"
- [x] Hero com animações e stats
- [x] Seção de pilares em cards
- [x] Destaque SILAS
- [x] Barra de acesso no footer
- [x] Banner de cookies
- [ ] Modal de login para "Acesso Megatecnologia"
- [ ] Animar contagem dos números das stats
- [ ] Integrar logos reais dos clientes
- [ ] Substituir placeholders por imagens reais
- [ ] Modo escuro (prefers-color-scheme)

================================================================================
🤝 CONTRIBUINDO
================================================================================

Contribuições são bem-vindas! Siga o fluxo:

  1. Faça um fork do projeto
  2. Crie uma branch: git checkout -b feature/minha-feature
  3. Commit suas mudanças: git commit -m 'feat: minha feature'
  4. Push: git push origin feature/minha-feature
  5. Abra um Pull Request

PADRÃO DE COMMITS
-----------------

Este projeto segue Conventional Commits — https://www.conventionalcommits.org/

  feat:     nova funcionalidade
  fix:      correção de bug
  style:    mudanças visuais (CSS)
  refactor: refatoração sem mudança de comportamento
  docs:     documentação
  chore:    tarefas de manutenção

================================================================================
📄 LICENÇA
================================================================================

Distribuído sob a licença MIT. Veja LICENSE para mais informações.

================================================================================
👤 AUTOR
================================================================================

  Megatecnologia
  🌐 https://megatecnologia.com.br
  📧 comercial@megatecnologia.com.br
  📞 (55) 3221 6451

================================================================================
                    Feito com 💙 e muito café em 2026.
              Se este projeto te ajudou, deixa uma ⭐ no repositório!
================================================================================
