# Learning English Verbs

Web application for learning English built with Nuxt 3.

## Stack

- Nuxt 3 (latest version)
- TypeScript (strict)
- Tailwind CSS
- Composition API
- ESLint + Prettier

## Features

### 1. Flashcards
- Interactive cards with Czech translation on the front side
- English verb forms on the back side
- Random selection of verbs (excluding mastered ones)
- Smooth 3D flip animation

### 2. Quiz Mode
- User writes all 3 forms of the verb (infinitive, past tense, past participle)
- Answer validation with support for multiple variants
- Automatic marking of mastered verbs
- Automatic transition to the next verb after a correct answer

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Progress Storage

Progress (mastered verbs) is saved to localStorage. To reset progress, use the button on the main page.

## Build

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

