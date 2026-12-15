Dev Stack Builder

Dev Stack Builder is an interactive web application built to help developers explore, compare, and assemble their ideal tech stack for modern software projects. Users can view technologies across various categories (Frontend, Backend, Database, DevOps, etc.) and add them to a personal stack list.
Quick Links

    Live Site: [https://effortless-gaufre-d35d13.netlify.app/]

    GitHub Repository: [https://github.com/sakib5411/Dev-Stack-Builder.git]
 Key Features

    Interactive Tech Catalog: Browse popular technologies displayed in responsive cards with ratings, difficulty tags, and badges.

    Custom Stack Builder: Add technologies to a dedicated sidebar panel with real-time tracking and duplicate prevention.

    Instant Removal & Clear All: Remove specific tools from your stack or clear the entire selection with a single click.

    Toast Notifications: Built-in alerts using react-toastify for feedback on additions, duplicates, and deletions.

    Fully Responsive: Smooth UI experience across desktop, tablet, and mobile layouts.

Technologies Used

    Framework: React.js (Vite)

    Language: TypeScript / JavaScript (ES6+)

    Styling: Tailwind CSS

    Icons: Lucide React

    Alerts: React-Toastify

    Data Source: Custom JSON (technologies.json
    
    
    
    React Questions & Answers
1. What is JSX, and why is it used in React?

Answer: JSX (JavaScript XML) is a syntax extension that allows us to write HTML-like structures directly inside JavaScript code. It is used in React to make building user interfaces intuitive and readable, combining component logic and visual layout in one file.
2. What is the difference between props and state?

Answer:

    Props: Read-only data passed down from a parent component to a child component. They cannot be modified by the receiving child.

    State: Local data managed inside a component that can change over time through user actions or events, triggering a re-render.

3. What does the useState hook do, and where did you use it in this project?

Answer: The useState hook allows functional components to store and manage dynamic state. In this project, I used useState in App.tsx to keep track of the selected items in the stack array and to toggle the mobile navigation drawer in Navbar.tsx.
4. What does the useEffect hook do, and why did you need it to load the JSON data?

Answer: useEffect handles side effects in React, such as fetching data or setting up subscriptions. I used it to perform an asynchronous fetch request to load technology records from technologies.json when the app first loads.
5. Why does every item in a .map() list need a unique key prop?

Answer: The key prop helps React efficiently identify which list items have changed, been added, or removed. This ensures fast re-rendering and avoids unexpected UI state bugs during list updates.
6. What is conditional rendering? Show one place you used it.

Answer: Conditional rendering means displaying specific UI components based on certain logic or state values.

Example: In YourStack.tsx, I rendered an empty state message when no tools are selected (stack.length === 0), and rendered the selected list once items exist in the stack.
7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

Answer:

    Parent to Child: Data is passed down directly via props.

    Child to Parent: The parent passes a callback function as a prop, which the child calls with the relevant data as an argument when an event (like a button click) occurs.