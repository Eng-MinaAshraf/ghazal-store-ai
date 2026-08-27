# AI-Assisted React E-Commerce Application

A complete React e-commerce application (Ghazal Store) developed independently with AI utilized as a development assistant, showcasing an iterative AI-human workflow.

## Features

- **Product browsing**: Grid layout for displaying products.
- **Search & Filtering**: Real-time searching, category filtering, and sorting.
- **Product details**: Dedicated product pages with dynamic parameters and quantity selectors.
- **Shopping cart**: Centralized cart using Zustand with localStorage persistence.
- **Checkout form**: Complex form validation using React Hook Form and Zod.
- **Responsive UI**: Tailwind CSS grids optimized for mobile, tablet, and desktop.
- **Accessibility considerations**: Proper ARIA labels, semantic HTML, and associated error messages.
- **State handling**: Elegant loading, empty, and error states.

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- Lucide React

## AI-Assisted Development

AI was strictly utilized as a development assistant throughout the lifecycle of this project. It was used for:
- architecture planning and component scaffolding
- implementation assistance and typing
- code review, debugging, and accessibility/responsive auditing

Human review and manual intervention were performed continuously to ensure architectural integrity.

## Documentation

Please review the following documentation files to trace the exact AI-assisted workflow:
- [AI Prompts](./AI-PROMPTS.md): All prompts used during the development stages.
- [AI Assistance](./AI-ASSISTANCE.md): High-level overview of how AI was utilized vs. human oversight.
- [Manual Improvements](./MANUAL-IMPROVEMENTS.md): Concrete examples of how AI-generated code was manually refactored and improved.

## Running the Application

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Type-check the project:
   ```bash
   npm run typecheck
   ```
