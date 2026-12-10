// ==========================================
// E4: FETCHING DATA FROM THE COURSE API
// ==========================================
const MY_CUSTOMER_NUMBER = 5; // Customer 5 = Tassula ry
const API_BASE = 'https://vectorsigma.org/briefer/api/v1';

if (document.getElementById('animal-list')) {
    const listElement = document.getElementById('animal-list');
    const statusElement = document.getElementById('status-message');
    const nextButton = document.getElementById('next-button');
    const customerInfo = document.getElementById('customer-info');
    const searchInput = document.querySelector('#animal-search');
    const resultCount = document.querySelector('#result-count');
    const noResults = document.querySelector('#no-results');

    let allLoadedAnimals = []; 
    let nextCursor = null;     
    const LIMIT = 6;           

    async function loadCustomer() {
        try {
            const res = await fetch(`${API_BASE}/customer?customer=${MY_CUSTOMER_NUMBER}`);
            if (!res.ok) throw new Error("Failed");
            const data = await res.json();
            const company = data.company ? data.company : "Tassula ry";
            const town = data.town ? data.town : "Seinäjoki";
            customerInfo.textContent = `${company} - ${town}`;
        } catch (error) {
            customerInfo.textContent = "Tassula ry - Seinäjoki";
        }
    }

    async function loadAnimals(url, retries = 3) {
        statusElement.textContent = "Loading animals...";
        listElement.setAttribute('aria-busy', 'true');
        try {
            const res = await fetch(url);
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
            const availableAnimals = data.items.filter(animal => animal.adopted !== true);
            if (availableAnimals.length === 0 && allLoadedAnimals.length === 0) {
                statusElement.textContent = "All our animals have found homes!";
                listElement.innerHTML = "";
                nextButton.hidden = true;
                return;
            }
            statusElement.textContent = ""; 
            allLoadedAnimals = allLoadedAnimals.concat(availableAnimals);
            nextCursor = data.next;
            applyFilterAndRender();
            if (nextCursor) {
                nextButton.hidden = false;
                nextButton.onclick = () => {
                    const nextUrl = `${API_BASE}/items?customer=${MY_CUSTOMER_NUMBER}&limit=${LIMIT}&cursor=${nextCursor}`;
                    loadAnimals(nextUrl);
                };
            } else {
                nextButton.hidden = true;
            }
        } catch (error) {
            statusElement.textContent = `Error: ${error.message}`;
        } finally {
            listElement.removeAttribute('aria-busy');
        }
    }

    function applyFilterAndRender() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        listElement.innerHTML = ""; 
        const filteredAnimals = allLoadedAnimals.filter(animal => {
            const name = (animal.name ?? "").toLowerCase();
            const species = (animal.species ?? "").toLowerCase();
            const kind = (animal.kind ?? "").toLowerCase(); 
            return name.includes(searchTerm) || species.includes(searchTerm) || kind.includes(searchTerm);
        });
        resultCount.textContent = `Showing ${filteredAnimals.length} of ${allLoadedAnimals.length} animals.`;
        noResults.hidden = filteredAnimals.length !== 0;
        filteredAnimals.forEach(animal => {
            const article = document.createElement('article');
            article.className = 'animal-card';
            const name = animal.name || "Unknown Animal";
            const story = animal.story || "No story yet.";
            const kind = animal.kind || animal.species || "Animal";
            let waitingText = "";
            if (animal.arrived) {
                const arrival = new Date(animal.arrived + 'T12:00');
                if (!isNaN(arrival.getTime())) { 
                    const today = new Date();
                    const diffDays = Math.ceil(Math.abs(today - arrival) / (1000 * 60 * 60 * 24));
                    if (!isNaN(diffDays)) { 
                        waitingText = ` (Waiting for ${diffDays} days)`;
                    }
                }
            }
            if (animal.image && typeof animal.image === 'string' && animal.image.trim() !== "") {
                const img = document.createElement('img');
                img.src = animal.image;
                img.alt = `Photo of ${name}`;
                img.onerror = () => { img.style.display = 'none'; }; 
                article.appendChild(img);
            }
            const title = document.createElement('h3');
            title.textContent = `${name} (${kind}) ${waitingText}`;
            const desc = document.createElement('p');
            desc.textContent = story;
            article.appendChild(title);
            article.appendChild(desc);
            listElement.appendChild(article);
        });
    }

    searchInput.addEventListener('input', applyFilterAndRender);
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

// ==========================================
// LIVE TASK: CUSTOMER REVIEWS (index.html)
// ==========================================
const reviewsContainer = document.getElementById('reviews');
const filterCheckbox = document.getElementById('top-reviews-filter');

if (reviewsContainer && filterCheckbox) {
    // This fetches Tassula's reviews (customer=5)
    const REVIEWS_API = `${API_BASE}/reviews?customer=${MY_CUSTOMER_NUMBER}`;
    let allReviews = [];

    // Requirement 5: Check localStorage for previous choice
    if (localStorage.getItem('topReviewsOnly') === 'true') {
        filterCheckbox.checked = true;
    }

    async function fetchReviews() {
        try {
            const res = await fetch(REVIEWS_API);
            if (!res.ok) throw new Error("API failed");
            
            const data = await res.json();
            allReviews = data.items || [];
            renderReviews();
        } catch (error) {
            // Requirement 6: If API fails, rest of the page works
            reviewsContainer.innerHTML = "<p>Reviews are currently unavailable. Please try again later.</p>";
        }
    }

    function renderReviews() {
        const showOnlyTop = filterCheckbox.checked;
        
        // Requirement 4: Filter logic
        const filtered = allReviews.filter(review => {
            if (showOnlyTop) return review.rating === 4 || review.rating === 5;
            return true;
        });

        if (filtered.length === 0) {
            reviewsContainer.innerHTML = "<p>No reviews match your filter.</p>";
            return;
        }

        reviewsContainer.innerHTML = filtered.map(review => {
            // Requirement 3: Anonymous if no name
            const author = review.name ? review.name : "Anonymous";
            
            // Requirement 2: Stars show correctly
            const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
            
            // Requirement 1: data-id and data-rating
            return `
                <article class="review-card" data-id="${review.id}" data-rating="${review.rating}">
                    <div class="stars" aria-label="${review.rating} out of 5 stars">${stars}</div>
                    <p class="review-text">"${review.text}"</p>
                    <p class="review-author">- ${author}</p>
                </article>
            `;
        }).join('');
    }

    filterCheckbox.addEventListener('change', () => {
        localStorage.setItem('topReviewsOnly', filterCheckbox.checked);
        renderReviews();
    });

    fetchReviews();
}