# Quiz Application

A pixel-perfect, interactive quiz application built with React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive for desktop screens with a beautiful gradient background
- **Interactive Questions**: Multiple-choice questions with smooth transitions
- **Real-time Score Calculation**: Instant score calculation on quiz completion
- **Beautiful UI**: Pixel-perfect design with animations and hover states
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels and keyboard navigation
- **Smooth Animations**: CSS animations for slide-in, fade-in, and scale effects

## Design Specifications

- **Color Scheme**: Soft blue gradients with cyan and pink accents
- **Typography**: Clean, modern sans-serif typography with proper hierarchy
- **Mascot**: Interactive cute paw print character with animated hover effects
- **Responsive Cards**: White rounded cards with shadow effects
- **Interactive Buttons**: Smooth transitions and hover states

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for fast development and building
- **PostCSS & Autoprefixer** for CSS processing

## Installation

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Create a production build:

```bash
npm run build
```

## Preview

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx           # App header with logo
│   ├── QuestionCard.tsx     # Question display component
│   ├── OptionButton.tsx     # Option selection button
│   ├── NavigationButtons.tsx # Previous/Next navigation
│   └── MascotCharacter.tsx  # Cute mascot display
├── pages/
│   ├── QuizPage.tsx         # Main quiz page
│   └── ResultsPage.tsx      # Results display page
├── data/
│   └── quizData.ts          # Quiz questions and answers
├── App.tsx                  # Main application component
├── main.tsx                 # React entry point
└── index.css                # Global styles and animations
```

## Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators on buttons
- Color contrast compliant with WCAG 2.1 AA standards
- Descriptive alt text and labels

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
