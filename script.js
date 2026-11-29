// ==========================================
// E4: FETCHING DATA FROM THE COURSE API
// ==========================================

const MY_CUSTOMER_NUMBER = 5; // Customer 5 = Tassula ry
const API_BASE = 'https://vectorsigma.org/briefer/api/v1';

// Only run this if we are on the listing page (prevents errors on contact.html)
if (document.getElementById('animal-list')) {

    const listElement = document.getElementById('animal-list');
    const statusElement = document.getElementById('status-message');
    const nextButton = document.getElementById('next-button');
    const customerInfo = document.getElementById('customer-info');
    const searchInput = document.querySelector('#animal-search');
    const resultCount = document.querySelector('#result-count');
    const noResults = document.querySelector('#no-results');

    let allLoadedAnimals = []; // Keep track of data for the E3 filter
    let nextCursor = null;     // Keep track of the API's bookmark
    const LIMIT = 6;           // Load 6 at a time so we can test the button

    // 1. Fetch Customer Details
    async function loadCustomer() {
        try {
            const res = await fetch(`${API_BASE}/customer?customer=${MY_CUSTOMER_NUMBER}`);
            if (!res.ok) throw new Error("Failed");
            const data = await res.json();
            customerInfo.textContent = `${data.company ?? "Tassula ry"} - ${data.town ?? "Seinäjoki"}`;
        } catch (error) {
            customerInfo.textContent = "Could not load shelter info.";
        }
    }

    // 2. Fetch Animals (E4 Logic: Loading, 429, Error, Pagination)
    async function loadAnimals(url, retries = 3) {
        statusElement.textContent = "Loading animals...";
        listElement.setAttribute('aria-busy', 'true');
        
        try {
            const res = await fetch(url);

            // 429 Retry
            if (res.status === 429) {
                if (retries > 0) {
                    const waitTime = res.headers.get('Retry-After') || 2;
                    statusElement.textContent = `Server busy. Retrying in ${waitTime}s...`;
                    await new Promise(r => setTimeout(r, waitTime * 1000));
                    return loadAnimals(url, retries - 1);
                } else {
                    throw new Error("Too many requests.");
                }
            }

            if (!res.ok) throw new Error(`Error ${res.status}`);

            const data = await res.json();
            
            // Filter out adopted animals
            const availableAnimals = data.items.filter(animal => animal.adopted !== true);

            if (availableAnimals.length === 0 && allLoadedAnimals.length === 0) {
                statusElement.textContent = "All our animals have found homes!";
                listElement.innerHTML = "";
                nextButton.style.display = 'none';
                return;
            }

            statusElement.textContent = ""; 
            
            // Save animals to our array
            allLoadedAnimals = allLoadedAnimals.concat(availableAnimals);
            
            // Save the next cursor for the button
            nextCursor = data.next;

            // Render and apply E3 filter
            applyFilterAndRender();

            // Pagination Logic (Using the API's cursor)
            if (nextCursor) {
                nextButton.style.display = 'block';
                nextButton.onclick = () => {
                    // Fetch the next batch using the cursor the API gave us
                    const nextUrl = `${API_BASE}/items?customer=${MY_CUSTOMER_NUMBER}&limit=${LIMIT}&cursor=${nextCursor}`;
                    loadAnimals(nextUrl);
                };
            } else {
                nextButton.style.display = 'none'; // No more animals!
            }

        } catch (error) {
            statusElement.textContent = `Error: ${error.message}`;
        } finally {
            listElement.removeAttribute('aria-busy');
        }
    }

    // 3. E3 Filter + E4 Rendering
    function applyFilterAndRender() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        listElement.innerHTML = ""; 

        // Filter the loaded data based on the search box
        const filteredAnimals = allLoadedAnimals.filter(animal => {
            const name = (animal.name ?? "").toLowerCase();
            const species = (animal.species ?? "").toLowerCase();
            return name.includes(searchTerm) || species.includes(searchTerm);
        });

        // Update E3 result count
        resultCount.textContent = `Showing ${filteredAnimals.length} of ${allLoadedAnimals.length} animals.`;
        noResults.hidden = filteredAnimals.length !== 0;

        // Render E4 items safely
        filteredAnimals.forEach(animal => {
            const article = document.createElement('article');
            article.className = 'animal-card';
            
            const name = animal.name ?? "Unknown Animal";
            const story = animal.story ?? "No story yet.";
            
            // Sanna's Date Request (waiting days)
            let waitingText = "";
            if (animal.arrived) {
                const arrival = new Date(animal.arrived + 'T12:00');
                const today = new Date();
                const diffDays = Math.ceil(Math.abs(today - arrival) / (1000 * 60 * 60 * 24));
                waitingText = ` (Waiting for ${diffDays} days)`;
            }

            // Safe Image
            if (animal.image) {
                const img = document.createElement('img');
                img.src = animal.image;
                img.alt = `Photo of ${name}`;
                img.onerror = () => img.style.display = 'none'; 
                article.appendChild(img);
            }

            const title = document.createElement('h3');
            // Looks like: "Pörrö (guinea pig) (Waiting for 43 days)"
            title.textContent = `${name} (${animal.kind ?? animal.species}) ${waitingText}`;
            
            const desc = document.createElement('p');
            desc.textContent = story;

            article.appendChild(title);
            article.appendChild(desc);
            listElement.appendChild(article);
        });
    }

    // Listen for typing in the search box
    searchInput.addEventListener('input', applyFilterAndRender);

    // Start E4 (Initial load with limit, no cursor yet)
    loadCustomer();
    loadAnimals(`${API_BASE}/items?customer=${MY_CUSTOMER_NUMBER}&limit=${LIMIT}`);
}

// ==========================================
// E3: ADOPTION ENQUIRY FORM
// ==========================================
const enquiryForm = document.querySelector("#enquiry-form");

if (enquiryForm) {
    const formStatus = document.querySelector("#form-status");

    const fields = [
        { input: document.querySelector("#name"), error: document.querySelector("#name-error"), label: "Please enter your name." },
        { input: document.querySelector("#email"), error: document.querySelector("#email-error"), label: "Please enter a valid email address." },
        { input: document.querySelector("#animal"), error: document.querySelector("#animal-error"), label: "Please tell us which animal interests you." },
        { input: document.querySelector("#message"), error: document.querySelector("#message-error"), label: "Please tell us a little about yourself." }
    ];

    fields.forEach(function (field) {
        field.input.addEventListener("input", function () {
            field.error.textContent = "";
            field.input.removeAttribute("aria-invalid");
        });
    });

    enquiryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;
        let firstInvalidField = null;

        fields.forEach(function (field) {
            let message = "";

            if (field.input.value.trim() === "") {
                message = field.label;
            } else if (field.input.type === "email" && !field.input.validity.valid) {
                message = field.label;
            }

            field.error.textContent = message;

            if (message) {
                field.input.setAttribute("aria-invalid", "true");
                isValid = false;
                if (!firstInvalidField) firstInvalidField = field.input;
            } else {
                field.input.removeAttribute("aria-invalid");
            }
        });

        if (!isValid) {
            formStatus.textContent = "Please correct the errors in the form.";
            firstInvalidField.focus();
            return;
        }

        const enquiry = {
            name: document.querySelector("#name").value.trim(),
            email: document.querySelector("#email").value.trim(),
            animal: document.querySelector("#animal").value.trim(),
            message: document.querySelector("#message").value.trim()
        };

        try {
            const savedEnquiries = JSON.parse(localStorage.getItem("tassulaEnquiries") || "[]");
            savedEnquiries.push(enquiry);
            localStorage.setItem("tassulaEnquiries", JSON.stringify(savedEnquiries));
            formStatus.textContent = "Your enquiry has been saved in this browser. Thank you!";
            enquiryForm.reset();
        } catch (error) {
            formStatus.textContent = "Sorry, your enquiry could not be saved in this browser.";
        }
    });
}

// ==========================================
// E3: CLOSE ADOPTION HELP POPOVER WITH ESCAPE
// ==========================================
const adoptionHelp = document.querySelector("#adoption-help");

if (adoptionHelp) {
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && adoptionHelp.matches(":popover-open")) {
            adoptionHelp.hidePopover();
        }
    });
}