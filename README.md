# Dev Stack Builder

**Dev Stack Builder** is an interactive web application built to help developers explore, compare, and assemble their ideal tech stack for modern software projects. Users can browse technologies across Frontend, Backend, Database, Language, Styling, and DevOps categories and build a custom stack list in real time.

## Quick Links

- **Live Site:** [https://effortless-gaufre-d35d13.netlify.app/](https://effortless-gaufre-d35d13.netlify.app/)
- **GitHub Repository:** [https://github.com/sakib5411/Dev-Stack-Builder](https://github.com/sakib5411/Dev-Stack-Builder)

## Key Features

1. **Interactive Tech Catalog & Loading State:** Loads 12 curated technologies dynamically from `public/technologies.json` with a loading spinner and displays responsive cards showing icons, badges, categories, difficulty tags, and star ratings.
2. **Custom Stack Builder & Toast Alerts:** Add technologies to the sticky **Your Stack** sidebar with live item counts, duplicate prevention, disabled `✓ Added to Stack` card state, single-item (`✕`) removal, **Remove All**, and instant `react-toastify` notifications.
3. **Responsive UI & Single-Place Brand Theme:** Features a sticky desktop and mobile hamburger navbar, two-tone hero banner, responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop), and a shared orange → pink → violet CSS gradient variable (`--gradient-brand`) defined in one place (`src/index.css`).

## Technologies Used

- **Framework:** React.js (Vite)
- **Language:** TypeScript / JavaScript (ES6+)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Notifications:** React-Toastify
- **Data Source:** Local JSON (`public/technologies.json`)

---

## React Questions & Answers

### 1. What is JSX, and why is it used in React?

JSX (JavaScript XML) is a syntax extension that lets us write HTML-like markup directly inside JavaScript/TypeScript code. It is used in React because it keeps component rendering logic and UI structure together, making components easier to write, read, and maintain.

### 2. What is the difference between props and state?

- **Props:** Read-only inputs passed from a parent component down to a child component. The child cannot modify them.
- **State:** Internal, mutable data managed within a component that updates over time in response to user actions or async events, triggering a re-render.

### 3. What does the `useState` hook do, and where did you use it in this project?

`useState` lets functional components store and update state values across renders. In this project, it is used in `src/App.tsx` to store `technologies`, the selected `stack` list, and the `loading` flag, and in `src/components/Navbar.tsx` to manage `isOpen` (mobile drawer toggle) and `activeLink`.

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?

`useEffect` runs side effects after a component renders, such as fetching external or local data. Because reading `technologies.json` with `fetch()` is an asynchronous side effect, `useEffect` runs it once when `App` mounts, populates `technologies`, and clears the `loading` state when finished.

### 5. Why does every item in a `.map()` list need a unique `key` prop?

The `key` prop lets React uniquely identify each list element across renders so it knows exactly which item was added, updated, or removed. Using a stable unique ID (like `tech.id` or `item.id`) prevents UI bugs and avoids unnecessary re-rendering of unchanged items.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means rendering different UI elements depending on a condition or state value. For example, in `src/components/YourStack.tsx`, when `stack.length === 0`, the component renders the `"Your stack is empty."` box; otherwise, it renders the selected technologies list and the `"Remove All"` button.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

- **Parent to Child:** The parent passes data downward via JSX props (e.g., `<TechCard tech={tech} isSelected={...} />`).
- **Child to Parent:** The parent passes a callback function as a prop (e.g., `onAddToStack={handleAddToStack}` or `onRemoveFromStack={handleRemoveFromStack}`), and the child invokes that callback with the selected technology or ID when clicked.
