# How AI Assisted the Development

AI was used as a development assistant throughout the project rather than as a replacement for human implementation and review. The goal was to accelerate boilerplate generation while keeping tight control over architecture, state management, and accessibility.

## Planning

AI helped break the application into smaller implementation tasks and identify the required component structure before writing any code. Using a step-by-step prompting strategy, we laid out the routes, state management approach (Zustand), and the form validation strategy (Zod + React Hook Form).

## Implementation

AI assisted with:
- Scaffolding the React components (Home, Products, Cart, Checkout).
- Generating TypeScript interfaces for the product data model.
- Implementing the baseline UI using Tailwind CSS utility classes and Lucide React icons.
- Setting up the React Router structure.
- Creating the checkout form validation schema.
- Writing the Zustand store structure for shopping cart persistence.

## Review

AI was also used as a strict reviewer against the generated codebase to check for:
- Accessibility concerns (e.g., missing ARIA labels).
- Responsive behavior (e.g., checking grids at mobile viewports).
- Duplicated logic and tight coupling.
- State management issues and potential re-render bugs.
- Edge cases in form validation and empty states.

## Human Responsibility

I reviewed the generated code, tested the application flow, corrected implementation issues, and actively refactored the generated code where it did not meet the project's strict requirements. This included separating tightly coupled UI components, migrating scattered local state into centralized stores, and ensuring proper semantic HTML for screen readers.
