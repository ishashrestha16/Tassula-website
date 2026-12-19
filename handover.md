# Handover — fixes from peer user tests

The classmate user tests were done on the E4 version of the site. Below are the findings from the two reports and what has been changed.

## Report 1 — ptsvzaur9l

### 1. Visiting information is difficult to find (severity 3, heuristic 6)
Finding: the tester could not find clear visiting hours, location or direct contact details.
Fix: added a visible contact/visit information block on the front page (address, opening hours, email) and a clear link to the contact page.

### 2. Animal availability and adoption costs are unclear (severity 2, heuristic 1)
Finding: the tester could not see whether animals were available or how much adoption costs.
Fix: the React listing now filters out adopted animals and every card links to its own detail view (`#/item/:id`) where the animal's status and story are shown. The adoption page explains that adoption is free of charge.

### 3. Animal photographs are missing (severity 2, heuristic 8)
Finding: the listing cards showed coloured placeholders instead of real photos.
Fix: `AnimalCard.tsx` now renders the `image` field from the API with descriptive `alt` text, and hides the image with `onError` if the file is missing, so no broken image icons appear.

## Report 2 — ptsvzaur9l

### 4. Animals appeared hardcoded, no pagination, no single-animal links
Finding: the tester saw a static list with no API, no pagination and no links to individual animals.
Fix (done in E4–E6): the React listing now fetches `/api/v1/items?customer=5` with TanStack Query (`useQuery`), supports a search filter, uses the API's `next` cursor for "Next", and each card links to `#/item/:id`. The old hardcoded HTML list is no longer used for the React listing.

## Other accessibility checks kept in place
- `aria-live="polite"` on the result count so screen readers announce updates.
- Loading state uses `role="status"`; error state uses `role="alert"` and a "Try again" button.
- Keyboard focus styles are kept from the main stylesheet.