# AI Log – Tassula ry Website

## 1. Purpose of AI use

I used ChatGPT to help me understand the E1, E2 and E3 assignments and plan the structure and features of my website.

## 2. How I used AI

- I asked for help understanding the assignment instructions.
- I used AI suggestions to plan the four HTML pages.
- I asked questions about basic HTML structure, navigation and CSS.
- I used AI to understand JavaScript and create a search feature for the animal listing page.
- I asked for guidance on testing keyboard accessibility and updating the result count.

## 3. My own work

I created and edited the HTML, CSS and JavaScript files in my GitHub repository. I added the animal information for Julie, Max and Snowball. I tested the search feature in my browser and checked that it works using the keyboard.

## 4. What I learned

I learned how to create basic HTML pages, add navigation links and organise website content. I also learned how JavaScript can find HTML elements, respond to user input, filter animal listings and update a status message.

## 5. Reflection

AI helped me understand the tasks and guided me through the coding process step by step. I copied the code into my project, tested the results and learned how the search feature works. I made the changes in my own project and checked that they worked.

## 6. E3 progress – 20 November 2026

I created a JavaScript file called `script.js` and linked it to `listing.html` using the `defer` attribute. I added a search feature that allows visitors to find animals by name or type. The page also displays how many animals match the search and shows a message when no animals match.

I tested the search feature in the browser and confirmed that it works using the keyboard.

## 7. E3 progress – 21 November 2026
I added an adoption enquiry form to the contact page. I used JavaScript to validate the form, display error messages and save enquiries in the browser using localStorage. I also added an Adoption Help popover that opens and closes with a real button. I tested the form and popover, including keyboard operation.

## 8. E3 corrections – 28 November 2026**

I corrected the contact form after reviewing the teacher's feedback. I added `aria-describedby` to all four form fields to connect them to their error messages. I checked that empty fields display clear error messages and that invalid email addresses are rejected.

I also updated the Adoption Help popover to use the HTML Popover API. I tested that it opens with the button and closes using the Escape key.

I added CSS styling to make the error messages easier to see. I tested the form and popover in the browser and confirmed that they work correctly.

**AI assistance:** I used ChatGPT for guidance on understanding the feedback, correcting the code and testing the features. I made the changes in my own project and tested them myself.

## 9. E4 progress – 29 November 2026

I updated the `listing.html` and `script.js` files to fetch live data from the Course API for Customer 5 (Tassula ry). I replaced the hardcoded HTML animal cards with dynamic JavaScript rendering.

I implemented the following E4 features:
- A `fetch()` call using `async/await` to load the list of animals from `/items?customer=5`.
- A retry loop that waits for the `Retry-After` header if the server returns a 429 error.
- A loading state, an empty state, and an error message to handle different API responses.
- Sanna's change request: calculating the difference between the arrival date (`arrived`) and today to show "Waiting for X days" on each animal card.
- A "Show more" button that uses the API's cursor to load the next page of animals.
- Accessible rendering using `textContent` (to prevent XSS), `aria-busy` on the list while loading, and `alt` text on images.
- Filtering out adopted animals so they disappear from the list, as requested in the brief.

I also connected my E3 search filter to the newly loaded live data, so the search bar still works correctly when the animals are loaded from the API. When I type "cat" or "dog", the list updates immediately and shows the correct count.

**AI assistance:** I used ChatGPT to understand the event loop, write the 429 retry logic, calculate the waiting days, and safely render the API data without null errors or broken images. I tested the page in my browser and confirmed that the loading, error, search, and "waiting days" features work correctly.

## 10. Live Task – Reviews (December)
I used AI to help implement the new customer reviews section on the front page (index.html). I learned how to fetch the review data from the API, how to generate star ratings dynamically using JavaScript, and how to handle missing names by displaying "Anonymous". I also used AI to figure out how to save the checkbox filter (4- and 5-star reviews) in `localStorage` so it remembers the user's choice after a page reload. Finally, I tested the API error state using `?simulate=500` to ensure the rest of the site remains functional even if the reviews fail to load.