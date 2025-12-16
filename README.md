# Učení anglických sloves

Webová aplikace pro učení nepravidelných anglických sloves postavená na Nuxt 3.

## Stack

- Nuxt 3 (nejnovější verze)
- TypeScript (striktní)
- Tailwind CSS
- Composition API
- ESLint + Prettier

## Funkcionality

### 1. Flipovací kartičky
- Interaktivní kartičky s českým překladem na přední straně
- Anglické tvary na zadní straně
- Náhodný výběr sloves (vyjma zvládnutých)
- Plynulá 3D flip animace

### 2. Quiz mód
- Uživatel píše všechny 3 tvary slovesa (infinitiv, minulý čas, minulé příčestí)
- Validace odpovědí s podporou více variant
- Automatické označení zvládnutých sloves
- Automatický přechod na další sloveso po správné odpovědi

## Instalace

```bash
# Instalace závislostí
npm install

# Spuštění vývojového serveru
npm run dev
```

Aplikace bude dostupná na `http://localhost:3000`

## Struktura projektu

```
/eng-3
├── assets/data/verbs.json    # Parsovaná data sloves
├── composables/              # Business logika
│   ├── useVerbs.ts           # Správa sloves
│   ├── useLearningState.ts   # Ukládání zvládnutých sloves
│   └── useQuiz.ts            # Logika quiz módu
├── components/               # Vue komponenty
│   ├── FlashCard.vue         # Flipovací kartička
│   ├── QuizForm.vue          # Formulář pro quiz
│   └── VerbCard.vue          # Zobrazení slovesa
├── pages/                     # Stránky aplikace
│   ├── index.vue             # Hlavní stránka
│   ├── flashcards.vue        # Flipovací kartičky
│   └── quiz.vue              # Quiz mód
└── types/                    # TypeScript typy
    └── verb.ts               # Typy pro slovesa
```

## Data

Data sloves jsou parsována z `ns.html` do `assets/data/verbs.json` pomocí parseru v `scripts/parse-verbs.js`.

Pro opětovné parsování dat:
```bash
node scripts/parse-verbs.js
```

## Ukládání progresu

Progres (zvládnutá slovesa) se ukládá do localStorage. Pro resetování progresu použij tlačítko na hlavní stránce.

## Build

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

