const database = [
{
title: "Google",
description: "Search for information and websites.",
category: "Websites",
link: "https://www.google.com",
keywords: "search internet information"
},
{
title: "Wikipedia",
description: "Explore knowledge and education.",
category: "Websites",
link: "https://www.wikipedia.org",
keywords: "education history science"
},
{
title: "YouTube",
description: "Watch videos and entertainment.",
category: "Videos",
link: "https://www.youtube.com",
keywords: "movies tutorials entertainment"
},
{
title: "Spotify",
description: "Listen to music and podcasts.",
category: "Music",
link: "https://www.spotify.com",
keywords: "songs audio podcasts"
},
{
title: "Unsplash",
description: "Discover beautiful photographs.",
category: "Images",
link: "https://unsplash.com",
keywords: "pictures photography photos"
},
{
title: "Amazon",
description: "Explore products and shopping.",
category: "Products",
link: "https://www.amazon.com",
keywords: "shopping fashion electronics"
},
{
title: "BBC News",
description: "Read international news.",
category: "News",
link: "https://www.bbc.com/news",
keywords: "world politics business"
},
{
title: "Internet Archive",
description: "Explore digital books and resources.",
category: "Downloads",
link: "https://archive.org",
keywords: "books files documents"
}
];

let selectedCategory = "All";

function searchNow() {
const input = document.getElementById("searchInput");
const query = input.value.toLowerCase().trim();

const results = database.filter(function(item) {
    const text = (
        item.title + " " +
        item.description + " " +
        item.category + " " +
        item.keywords
    ).toLowerCase();

    const matchesSearch = query === "" ||
        text.includes(query);

    const matchesCategory = selectedCategory === "All" ||
        item.category === selectedCategory;

    return matchesSearch && matchesCategory;
});

displayResults(results);

}

function filterCategory(category) {
selectedCategory = category;
searchNow();
}

function displayResults(results) {
const container = document.getElementById("resultsContainer");
const heading = document.getElementById("resultsHeading");

if (!container || !heading) {
    return;
}

container.innerHTML = "";
heading.textContent = results.length + " Search Results";

if (results.length === 0) {
    container.textContent = "No results found. Try another search.";
    return;
}

results.forEach(function(item) {
    const card = document.createElement("div");
    card.style.background = "#142c49";
    card.style.padding = "18px";
    card.style.marginBottom = "15px";
    card.style.borderRadius = "10px";

    const title = document.createElement("h3");
    title.textContent = item.title;
    title.style.color = "#38a5ff";

    const description = document.createElement("p");
    description.textContent = item.description;

    const category = document.createElement("p");
    category.textContent = "Category: " + item.category;

    const link = document.createElement("a");
    link.textContent = "Visit Website →";
    link.href = item.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.color = "#ff9d24";

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(category);
    card.appendChild(link);

    container.appendChild(card);
});

}

document.addEventListener("DOMContentLoaded", function() {
const input = document.getElementById("searchInput");

if (input) {
    input.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchNow();
        }
    });
}

displayResults(database);

});