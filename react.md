
# Vanilla JavaScript vs React

## 1. Introduction

In this project, I first created the animal listing using vanilla JavaScript. Later, I converted the animal listing into a React application using TypeScript.

Both approaches allow users to view and search for animals, but they work in different ways.

## 2. Comparison

| Feature | Vanilla JavaScript | React |
|---|---|---|
| Main technology | JavaScript | React and TypeScript |
| Page updates | Manually update HTML elements | React updates the interface |
| Components | HTML elements managed with JavaScript | Reusable React components |
| Animal cards | Created using JavaScript | Created using AnimalCard component |
| Search | JavaScript event listeners | React state |
| API data | Fetch API | Fetch API with a separate API module |
| Pagination | JavaScript functions | React state and functions |
| Detail page | Requires manual page updates | React displays selected animal details |

## 3. Quantitative Comparison

The project structure changed during the conversion:

- Vanilla JavaScript: 1 main listing script (`script.js`).
- React: 2 main TSX components (`App.tsx` and `AnimalCard.tsx`).
- React: 1 separate API module (`api.ts`).
- React: 1 reusable AnimalCard component used for displaying animal information.

These numbers describe the main files and components in my project, not performance measurements.

## 4. Advantages of React

- Components can be reused.
- The code is divided into smaller parts.
- State makes it easier to update the page.
- It is easier to manage larger applications.

## 5. Advantages of Vanilla JavaScript

- It is simple to start with.
- It does not require installing React.
- It gives direct control over HTML elements.
- It is suitable for smaller websites.

## 6. Conclusion

Vanilla JavaScript was suitable for my original animal listing. However, React made it easier to organise the application into reusable components and manage the animal data, search and pagination.

I learned how React can make a larger application easier to maintain and develop.
