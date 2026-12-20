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

## 3. Quantitative Comparison (with numbers)

### Code size

| File | Lines |
|---|---:|
| `script.js` (vanilla listing + form + reviews) | ~190 lines |
| `app/src/App.tsx` | ~170 lines |
| `app/src/AnimalCard.tsx` | ~40 lines |
| `app/src/api.ts` | ~60 lines |
| `app/src/main.tsx` | ~45 lines |
| **React total (listing only)** | **~315 lines** |

The React version is more lines in total, but it is split into small, typed, reusable files. The vanilla version has all the logic in one long file.

### Build output size (from `npm run build`)

| Output | Size | Gzip |
|---|---:|---:|
| `assets/animals-*.js` (React listing) | 295.61 kB | 93.05 kB |
| `assets/animals-*.css` | 2.51 kB | 0.90 kB |
| `assets/style-*.css` | 2.30 kB | 0.89 kB |

The React listing is **93.05 kB gzipped** (including React, React Router and TanStack Query). This stays inside the course size budget.

### Runtime behaviour

| Behaviour | Vanilla JS (E4) | React + TanStack Query (E6) |
|---|---:|---:|
| API requests when opening the listing | 1 | 1 |
| API requests when returning to the listing within 60 s | 1 (refetch) | **0 (cached, staleTime = 60 000 ms)** |
| Retry attempts on 429 / 5xx | 3 (hand-written loop) | 3 (built into QueryClient) |
| Files to touch for an error state change | 1 (`script.js`) | 1 (`App.tsx`) |
| Components reused for both list and detail views | 0 | 1 (`AnimalCard`) |

### Summary of numbers

- Vanilla listing: **1 file**, no cache, 1 request every visit.
- React listing: **4 files**, **0 extra requests** within 60 seconds, **93 kB gzip** total bundle.
- Bundle budget: passes (93 kB gzip).

## 4. Advantages of React

- Components can be reused.
- The code is divided into smaller parts.
- State makes it easier to update the page.
- It is easier to manage larger applications.
- TanStack Query gives caching and retry handling almost for free.

## 5. Advantages of Vanilla JavaScript

- It is simple to start with.
- It does not require installing React.
- It gives direct control over HTML elements.
- It is suitable for smaller websites.
- Smaller bundle size (no framework).

## 6. Conclusion

Vanilla JavaScript was suitable for my original animal listing. However, React made it easier to organise the application into reusable components and manage the animal data, search and pagination. The numbers show the trade-off: the React bundle is 93 kB gzipped and the code is split into 4 files, but caching, retry logic and typed components make the listing easier to maintain.

I learned how React can make a larger application easier to maintain and develop.