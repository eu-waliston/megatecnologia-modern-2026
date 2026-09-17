# 🚀 Megatecnologia Modern 2026

> Uma releitura visual moderna da homepage da **Megatecnologia**, desenvolvida para atualizar a experiência visual do site sem comprometer a compatibilidade com sua estrutura existente.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Status](https://img.shields.io/badge/status-ativo-f39200?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-1d5e7e?style=for-the-badge)

🌐 **Site:** https://megatecnologia.com.br
🐛 **Issues:** utilize a aba [Issues](../../issues) do repositório para reportar problemas.
✨ **Sugestões:** novas ideias e melhorias também podem ser registradas em [Issues](../../issues).

---

## 📌 Sobre o projeto

O **Megatecnologia Modern 2026** é uma camada de modernização visual desenvolvida para a homepage da Megatecnologia, empresa gaúcha especializada em software por cocriação para os setores de **Energia** e **Agronegócios**.

O projeto nasceu com uma premissa simples:

> **Modernizar a experiência sem destruir o que já funciona.**

Em vez de substituir completamente a estrutura existente, a proposta é adicionar uma nova linguagem visual sobre o sistema atual, preservando URLs, scripts, assets e funcionalidades existentes sempre que possível.

O resultado combina:

* 🎨 Design system baseado em CSS Variables
* 🧊 Glassmorphism
* ✨ Microinterações
* 🌊 Animações suaves
* 👁️ Scroll reveal
* 📱 Responsividade
* ♿ Recursos de acessibilidade
* 🧭 Navegação contextual
* ⚡ JavaScript Vanilla, sem frameworks ou dependências externas

A experiência foi pensada para transmitir uma identidade mais contemporânea, mantendo os elementos institucionais da Megatecnologia.

---

## ✨ Principais recursos

### 🎨 Interface

* Design system centralizado em CSS Variables
* Glassmorphism aplicado ao header e cards
* Gradientes e elementos visuais modernos
* Microinterações em botões, cards, ícones e links
* Tipografia baseada na família **Inter**
* Hierarquia visual responsiva

### 🎬 Animações

* Scroll reveal utilizando `IntersectionObserver`
* Transições CSS suaves
* Animações de elementos decorativos
* Respeito à preferência `prefers-reduced-motion`
* Fallback para navegadores sem suporte ao `IntersectionObserver`

### 🧭 Navegação

* Header fixo
* Navegação ativa conforme a seção visível
* Scroll suave
* Compensação da altura do header ao navegar
* Menu mobile com botão hamburger animado
* Painel lateral para navegação em dispositivos menores

### 💎 Conteúdo

* Hero section com gradientes, orbs e grid visual
* Estatísticas destacadas
* Seção de pilares da empresa
* Destaque para o **SILAS**
* Seção de diferenciais
* Benefícios
* Soluções para Energia e Agronegócio
* Área de clientes
* CTA institucional
* Footer com informações de contato

### 🍪 Recursos adicionais

* Banner de cookies utilizando `localStorage`
* Ano automático no footer
* Barra de acesso
* Componentes preparados para integração com a estrutura existente

---

# 🛠️ Tecnologias

| Tecnologia               | Utilização                                        |
| ------------------------ | ------------------------------------------------- |
| **HTML5**                | Estrutura semântica da aplicação                  |
| **CSS3**                 | Layout, responsividade, animações e design system |
| **JavaScript ES2020+**   | Interações e comportamento da interface           |
| **CSS Grid**             | Construção de layouts                             |
| **Flexbox**              | Alinhamento e componentes                         |
| **IntersectionObserver** | Scroll reveal                                     |
| **LocalStorage**         | Persistência da preferência do banner de cookies  |
| **Inter**                | Tipografia                                        |

### Por que Vanilla?

O projeto não utiliza frameworks como React, Vue ou Angular.

Essa decisão é intencional: a homepage precisa coexistir com uma estrutura legada que utiliza scripts e recursos próprios. Manter HTML, CSS e JavaScript puros reduz o acoplamento e facilita a integração.

Em outras palavras: às vezes não precisamos colocar um Kubernetes dentro de uma landing page. A humanidade já sofreu o suficiente. 🫠

---

# 📁 Estrutura do projeto

```text
megatecnologia-modern-2026/
│
├── index.html
│   └── Estrutura principal da homepage
│
├── style.css
│   └── Design system, layout, responsividade e animações
│
├── script.js
│   └── Interações, menu mobile, reveal, cookies e navegação
│
└── README.md
    └── Documentação do projeto
```

---

# 🚀 Executando localmente

## 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/megatecnologia-modern-2026.git
cd megatecnologia-modern-2026
```

> Substitua `seu-usuario` pelo proprietário real do repositório.

## 2. Execute o projeto

Como o projeto não possui build, bundler ou dependências obrigatórias, basta abrir:

```text
index.html
```

diretamente no navegador.

### Servidor local

Para uma experiência mais próxima de um ambiente web real, também é possível utilizar um servidor HTTP local.

Com Node.js:

```bash
npx serve .
```

Ou com Python:

```bash
python -m http.server 8000
```

Depois, acesse:

```text
http://localhost:8000
```

---

# 🔌 Integração com o sistema existente

Um dos principais objetivos do projeto é permitir que a nova interface seja integrada à estrutura atual da Megatecnologia.

A implementação foi pensada como uma **camada visual**, evitando a remoção dos recursos legados.

## Fluxo recomendado

1. Faça um backup do template atual.
2. Preserve os arquivos e recursos utilizados pelo sistema existente.
3. Mantenha os links dos CSS legados.
4. Adicione o `style.css` moderno posteriormente na ordem de carregamento.
5. Substitua ou adapte a estrutura do `<body>` conforme necessário.
6. Mantenha os scripts legados carregados antes do `script.js`.
7. Teste todas as funcionalidades existentes após a integração.

### ⚠️ Compatibilidade com legado

A estrutura original utiliza recursos como:

* Prototype
* Scriptaculous
* SVGInject
* Scripts próprios da aplicação

O projeto **não tem como objetivo remover esses recursos**.

A proposta é adicionar uma nova camada de apresentação sobre a estrutura existente.

---

# 🎨 Design System

O projeto utiliza CSS Variables para centralizar os principais tokens visuais.

Isso permite alterar cores, espaçamentos, raios e outros elementos sem precisar percorrer dezenas de seletores manualmente. Pequena vitória contra o caos.

## 🎨 Cores

| Token               | Valor     | Aplicação                  |
| ------------------- | --------- | -------------------------- |
| `--azul-principal`  | `#1d5e7e` | Cor institucional          |
| `--azul-secundario` | `#4691dd` | Gradientes e destaques     |
| `--azul-escuro`     | `#364678` | Ações e áreas de contraste |
| `--laranja`         | `#f39200` | CTAs e destaques           |
| `--laranja-claro`   | `#ffb03a` | Estados de hover           |
| `--preto`           | `#0b1220` | Footer e áreas escuras     |

## 🔤 Tipografia

**Família:** Inter

Pesos utilizados:

```text
300 · 400 · 500 · 600 · 700 · 800
```

Os títulos utilizam uma escala fluida baseada em `clamp()` para adaptação entre diferentes tamanhos de tela.

## 📐 Espaçamento e bordas

```css
--radius-sm: 10px;
--radius-md: 18px;
--radius-lg: 28px;

--container: min(1180px, calc(100% - 40px));
```

---

# 🧩 Estrutura da homepage

A homepage está organizada em diferentes blocos de conteúdo:

| Seção            | Função                                             |
| ---------------- | -------------------------------------------------- |
| **Header**       | Navegação principal e acesso à área do cliente     |
| **Hero**         | Apresentação principal, estatísticas e CTAs        |
| **Pilares**      | Customização, parceria, versatilidade e eficiência |
| **Diferenciais** | Principais diferenciais da empresa                 |
| **Benefícios**   | Apresentação dos benefícios da solução             |
| **Soluções**     | SILAS, Energia e Agronegócio                       |
| **Clientes**     | Apresentação dos clientes                          |
| **CTA**          | Chamada para contato                               |
| **Footer**       | Marca, contatos, links e acesso                    |
| **Cookies**      | Controle e persistência da mensagem de cookies     |

---

# ♿ Acessibilidade

A interface foi desenvolvida considerando boas práticas de acessibilidade.

### Implementações

* [x] `prefers-reduced-motion`
* [x] `:focus-visible`
* [x] Navegação por teclado
* [x] Fechamento do menu com `Escape`
* [x] Atributos ARIA
* [x] `aria-expanded`
* [x] `aria-controls`
* [x] `aria-label`
* [x] Estrutura HTML semântica
* [x] Contraste visual adequado
* [x] Layout responsivo

A intenção é que a modernização visual não venha acompanhada daquele clássico detalhe em que o site fica lindo, mas só funciona para quem tem visão de águia e usa mouse gamer. 🦅

---

# 📱 Responsividade

A interface adapta sua estrutura conforme a largura disponível.

| Breakpoint | Comportamento                                    |
| ---------- | ------------------------------------------------ |
| `> 1024px` | Layout completo e grids amplos                   |
| `≤ 1024px` | Grids reduzidos e layouts adaptados              |
| `≤ 900px`  | Menu hamburger e navegação lateral               |
| `≤ 700px`  | Redução de espaçamentos e reorganização do SILAS |
| `≤ 600px`  | Layout em coluna única e botões expansivos       |

---

# 🧠 Decisões técnicas

## Sem frameworks

A ausência de frameworks é uma decisão arquitetural, não uma limitação.

O objetivo é manter:

* baixa complexidade;
* carregamento simples;
* fácil integração;
* menor acoplamento;
* compatibilidade com o sistema legado.

## CSS Variables

Os tokens visuais ficam centralizados, facilitando manutenção e evolução do design system.

## IntersectionObserver

O `IntersectionObserver` é utilizado para detectar a entrada dos elementos na viewport sem depender de listeners de scroll constantemente executados.

## `will-change`

O `will-change` é aplicado de maneira controlada nos elementos que utilizam animações, evitando consumo desnecessário de recursos gráficos.

## Passive listeners

Listeners de eventos de scroll utilizam `passive: true` quando aplicável, contribuindo para uma experiência de navegação mais fluida.

---

# 🗺️ Roadmap

## Interface

* [x] Header moderno
* [x] Hero section
* [x] Animações e elementos decorativos
* [x] Estatísticas
* [x] Cards de pilares
* [x] Destaque SILAS
* [x] Barra de acesso no footer
* [x] Banner de cookies
* [x] Layout responsivo
* [x] Recursos básicos de acessibilidade

## Próximas melhorias

* [ ] Modal de login para o acesso à Megatecnologia
* [ ] Animação de contagem das estatísticas
* [ ] Integração dos logos reais dos clientes
* [ ] Substituição de placeholders por imagens definitivas
* [ ] Suporte a modo escuro baseado em `prefers-color-scheme`
* [ ] Refinamento contínuo das microinterações
* [ ] Testes adicionais em diferentes navegadores e dispositivos

---

# 🤝 Contribuindo

Contribuições, correções e sugestões são bem-vindas.

## Fluxo

```bash
# 1. Crie um fork

# 2. Clone seu fork
git clone <seu-repositorio>

# 3. Crie uma branch
git checkout -b feature/minha-feature

# 4. Faça suas alterações

# 5. Commit
git commit -m "feat: adiciona minha feature"

# 6. Envie a branch
git push origin feature/minha-feature
```

Depois, abra um **Pull Request** descrevendo as alterações realizadas.

---

# 📝 Conventional Commits

O projeto segue a convenção de **Conventional Commits**.

| Tipo       | Uso                                        |
| ---------- | ------------------------------------------ |
| `feat`     | Nova funcionalidade                        |
| `fix`      | Correção de bug                            |
| `style`    | Alterações visuais ou de formatação        |
| `refactor` | Refatoração sem alteração de comportamento |
| `docs`     | Alterações na documentação                 |
| `chore`    | Manutenção e tarefas auxiliares            |

### Exemplos

```bash
git commit -m "feat: adiciona menu mobile"

git commit -m "fix: corrige navegação entre seções"

git commit -m "style: ajusta espaçamento do hero"

git commit -m "docs: atualiza README"
```

---

# 📄 Licença

Este projeto é distribuído sob a licença **MIT**.

Consulte o arquivo `LICENSE` para obter os termos completos da licença.

---

# 👤 Autor / Organização

**Megatecnologia**

🌐 https://megatecnologia.com.br
📧 [comercial@megatecnologia.com.br](mailto:comercial@megatecnologia.com.br)
📞 (55) 3221 6451

---

<div align="center">

### 💙 Megatecnologia Modern 2026

**Tecnologia, design e evolução contínua.**

Feito com 💙, CSS e uma quantidade questionável de café.

⭐ Se este projeto foi útil para você, considere deixar uma estrela no repositório.

</div>
