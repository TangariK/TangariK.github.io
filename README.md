# Portfólio — Kauã Tangari

Site pessoal full-stack do [Kauã Tangari](https://github.com/TangariK): projetos, experiência e stack.

**Ao vivo:** [https://tangarik.github.io](https://tangarik.github.io)

## Sobre o autor

Full-stack em **Contagem, Brasil**, construindo produto na **Ether Exchange** (crypto/fintech). Background em automação; dia a dia com **TypeScript**, **Next.js** e Node — além de Python, Flutter/Dart e integrações com IA.

Também atuou em startups, marketplaces (ex.: SítioFácil), sistemas como AeroEngenharia/KIA, e **chatbots com IA** (WhatsApp + OpenAI) para atendimento e primeiro contato de vendas.

Perfil GitHub: [TangariK](https://github.com/TangariK) · README: [TangariK/TangariK](https://github.com/TangariK/TangariK)

## Projetos em destaque

| Projeto | Status | Demo | Repo |
|---------|--------|------|------|
| **SítioFácil** | No ar | [sitiofacil.com.br](https://www.sitiofacil.com.br/) | Privado |
| **Breshopping** | Open source | — | [github.com/TangariK/breshopping](https://github.com/TangariK/breshopping) |
| **Gestor Chef (MkSystem)** | Em desenvolvimento | [mk-system.vercel.app](https://mk-system.vercel.app/) | Privado |
| **Utilities Financeiras** | Em desenvolvimento | [demo](https://utilitiesfinanceiras.kauatangari2.workers.dev/dashboard) | Privado |
| **TruckNav** | Parcial | [demo](https://trucknav-frontend.trucknav-app.workers.dev) | Privado |
| **Abolivion** | Jogável | [Game Jolt](https://gamejolt.com/games/abolivion/1086828) | [github.com/TangariK/Abolivion](https://github.com/TangariK/Abolivion) |
| **PRISMA** | Rascunho | [login](https://prisma-frontend-rust.vercel.app/login) | Privado |

Case studies (sem código proprietário): [portfolio-cases](https://github.com/TangariK/portfolio-cases)

## Stack deste site

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + **Framer Motion**
- **Lucide React** (ícones de UI) + **Devicon** via CDN (ícones de tecnologia)
- **Recharts** (radar de skills)
- Export estático (`output: 'export'`) → **GitHub Pages**

## Estrutura

```
├── app/
│   ├── layout.tsx       # Metadata, fontes, shell
│   ├── page.tsx         # Intro (Journey) → portfólio
│   └── globals.css      # Tema e utilitários
├── components/
│   ├── Journey.tsx      # Intro com skip + drag/swipe
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Technologies.tsx # Ícones + modal de detalhe, radar de skills, soft skills
│   ├── Projects.tsx     # Cards com demos / repos públicos + tags (papel/categoria/período)
│   ├── Experience.tsx   # Histórico completo (Ether, Sítio Fácil, TruckNav, Prisma...)
│   ├── About.tsx
│   ├── Contact.tsx      # Redes + downloads de currículo (PT/EN, PDF/Word)
│   └── WhatsAppButton.tsx
├── public/
│   └── resume/           # Currículo "atual" — nomes fixos, o que o site linka
├── resume/
│   ├── versions/          # Arquivo interno de versões datadas do currículo
│   └── README.md          # Como atualizar/versionar o currículo
└── .github/workflows/
    └── deploy.yml       # Build + GitHub Pages
```

## Desenvolvimento local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Build estático

```bash
npm run build
```

Saída em `out/` (pronta para Pages). O script gera `.nojekyll` automaticamente via workflow.

## Deploy (GitHub Pages)

O repositório **TangariK.github.io** publica em `https://tangarik.github.io`.

1. Push na branch `main`
2. O workflow `.github/workflows/deploy.yml` faz `npm ci` → `npm run build` → upload do `out/`
3. Em **Settings → Pages**, source = **GitHub Actions**

Deploy manual (alternativa):

```bash
npm run build
# publique a pasta out/ na branch gh-pages ou via Actions
```

## Personalização rápida

| O quê | Onde |
|-------|------|
| Projetos / links | `components/Projects.tsx` |
| Experiência | `components/Experience.tsx` |
| Texto do hero | `components/Hero.tsx` |
| Contato / redes | `components/Contact.tsx` |
| Cores | `tailwind.config.ts` |
| Tecnologias / soft skills / radar | `components/Technologies.tsx` |
| Currículo (atualizar versão) | `public/resume/` — veja `resume/README.md` |

## Licença

Uso pessoal do autor. Código dos produtos listados permanece sob as licenças dos respectivos repositórios (ex.: Breshopping — MIT).
