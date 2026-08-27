# AI Prompts Used During Development

## Prompt 01 — Architecture
```text
You are acting as a senior React + TypeScript engineer helping me build a production-quality frontend application.

I want to build an independent React e-commerce application inspired by the functionality of a modern online store.

Important:
Do NOT write code yet.

First, analyze the requirements below and create an implementation plan.

Application requirements:
- Home page
- Product listing
- Product details
- Search
- Category filtering
- Sorting
- Shopping cart
- Quantity controls
- Checkout form
- Form validation
- Loading states
- Empty states
- Error states
- Responsive desktop/tablet/mobile UI
- Persistent cart state

Technology:
- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- Lucide React

Engineering requirements:
- Component-based architecture
- Strong TypeScript typing
- Reusable components
- Clear separation of UI, state, and data
- Avoid unnecessary dependencies
- Avoid duplicated logic
- Accessible forms and interactive elements
- Responsive layout
- Maintainable folder structure

Before coding, provide:

1. Recommended architecture
2. Folder structure
3. Main routes
4. Component hierarchy
5. State management strategy
6. Data model
7. Form validation strategy
8. Responsive strategy
9. Potential edge cases
10. Implementation order

Do not generate implementation code yet.
```

## Prompt 02 — Foundation
```text
Using the implementation plan we agreed on, implement only the initial application foundation.

Create:
- Vite React TypeScript structure
- Routing
- Global layout
- Header
- Navigation
- Main content area
- Footer
- Responsive shell

Requirements:
- Use reusable React components
- Use TypeScript
- Use Tailwind CSS
- Use Lucide React for icons
- Do not implement products, cart, or checkout yet
- Do not introduce unnecessary dependencies
- Keep components small and maintainable

After implementation:
1. Explain what files were created or modified.
2. Identify assumptions.
3. Identify anything that still needs manual review.

Do not implement future features.
```

## Prompt 03 — Product Listing
```text
Implement the product listing feature using the existing architecture.

Requirements:
- Product TypeScript interface
- Local mock product data
- Product grid
- Product card component
- Product image
- Product name
- Price
- Category
- Rating
- Add to cart button
- Search
- Category filter
- Sorting
- Empty search result state

Important:
- Reuse existing components.
- Do not rewrite the application architecture.
- Do not introduce another state-management solution.
- Keep filtering and sorting logic separate from presentation where practical.
- Make the UI responsive.
- Use semantic HTML.
- Make interactive controls keyboard accessible.

After implementation, review your own code and list:
- possible bugs
- unnecessary complexity
- accessibility risks
- performance concerns
```

## Prompt 04 — Product Details
```text
Implement the product details page using the existing React architecture.

Requirements:
- Route: /products/:id
- Product image
- Product name
- Description
- Price
- Category
- Rating
- Quantity selector
- Add to cart
- Back/navigation behavior
- Not-found state for invalid product IDs

Constraints:
- Reuse the existing Product type and product data.
- Reuse existing Button, Card, and UI components where appropriate.
- Do not duplicate product logic.
- Do not introduce a new data-fetching library.
- Preserve responsive behavior.

After implementation, inspect the generated code for duplicated logic and refactor it where necessary.
```

## Prompt 05 — Cart
```text
Implement the shopping cart using Zustand.

Requirements:
- Add product to cart
- Remove product
- Increase quantity
- Decrease quantity
- Prevent invalid quantities
- Calculate subtotal
- Calculate total item count
- Empty cart state
- Cart persistence using localStorage
- Cart accessible from multiple routes

Constraints:
- Use one centralized cart store.
- Do not keep a second cart state inside individual components.
- Keep calculations deterministic.
- Use TypeScript.
- Do not store unnecessary UI state in the global store.

After implementation:
1. Review the store.
2. Check refresh persistence.
3. Check quantity edge cases.
4. Check duplicate product behavior.
5. Report any issue you find.
```

## Prompt 06 — Checkout
```text
Implement the checkout form using React Hook Form and Zod.

Fields:
- Full name
- Email
- Phone
- Address
- City

Requirements:
- Required field validation
- Email validation
- Phone validation
- Clear inline error messages
- Accessible labels
- Keyboard-friendly interaction
- Disabled submit state while submitting
- Successful submission state
- Preserve values when validation fails

Important:
- Do not collect payment card information.
- This is a frontend demo checkout flow only.
- Do not pretend that a real payment transaction occurred.

After implementation, test the form mentally against:
- empty submission
- invalid email
- invalid phone
- missing address
- valid submission
- repeated submission
```

## Prompt 07 — Responsive Review
```text
Act as a senior frontend reviewer.

Review the entire React application specifically for responsive behavior.

Check:
- 320px mobile width
- 375px mobile width
- 768px tablet width
- 1024px desktop width
- 1440px large desktop

Look for:
- horizontal overflow
- broken grids
- oversized text
- inaccessible buttons
- overlapping elements
- navigation problems
- product card inconsistencies
- cart layout issues
- checkout form issues

Do not redesign the application unnecessarily.

Return:
1. Problems found
2. Exact component/file affected
3. Why it is a problem
4. Recommended fix

Do not modify code until I approve the findings.
```

## Prompt 08 — Accessibility Review
```text
Perform an accessibility review of this React application.

Check:
- semantic HTML
- form labels
- keyboard navigation
- focus states
- button names
- icon-only buttons
- aria attributes
- error message association
- color contrast risks
- heading hierarchy
- image alt text
- interactive elements
- screen-reader clarity

Do not rewrite the application.

Return a table:

| Severity | Location | Problem | Recommended Fix |

Only report issues that are actually supported by the code.
```

## Prompt 09 — AI Code Review
```text
Review the current React application as a strict senior code reviewer.

Do not praise the code.

Look specifically for:
- bugs
- duplicated logic
- incorrect state management
- unnecessary re-renders
- unsafe assumptions
- TypeScript weaknesses
- accessibility problems
- responsive problems
- poor component boundaries
- unnecessary dependencies
- over-engineering
- dead code
- inconsistent naming

For every issue provide:

1. File
2. Problem
3. Why it matters
4. Suggested fix
5. Severity

Do not modify anything yet.
```

## Prompt 10 — Verification
```text
Verify the completed React application against the original requirements.

Create a requirement-by-requirement verification checklist.

For each requirement:
- PASS
- FAIL
- PARTIAL

For every FAIL or PARTIAL:
- identify the exact issue
- identify the affected file/component
- explain the expected behavior
- suggest the smallest appropriate fix

Also verify:
- npm run build
- TypeScript errors
- routing
- cart persistence
- form validation
- responsive behavior
- empty states
- invalid product routes

Do not claim something passed unless there is evidence in the implementation.
```
