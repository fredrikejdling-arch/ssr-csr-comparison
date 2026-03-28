
const recipes = [
    {
        title: "Pasta Aglio e Olio",
        description: "A classic Italian pasta dish that only needs a few ingredients. Perfect for when the fridge is almost empty but you still want something tasty.",
        time: "20 min",
        price: "Budget friendly",
        servings: "2 servings",
        ingredients: ["200g spaghetti", "4 cloves garlic", "Olive oil", "Chili flakes", "Parsley", "Salt"]
    },
    {
        title: "Veggie Stir Fry",
        description: "A quick and healthy stir fry with whatever vegetables you have at home. Great with rice or noodles on the side.",
        time: "15 min",
        price: "Budget friendly",
        servings: "2 servings",
        ingredients: ["1 bell pepper", "1 carrot", "100g broccoli", "Soy sauce", "Garlic", "Sesame oil"]
    },
    {
        title: "Quesadilla",
        description: "Crispy tortilla filled with melted cheese and whatever toppings you want. Ready in minutes and always hits the spot.",
        time: "10 min",
        price: "Budget friendly",
        servings: "1 serving",
        ingredients: ["1 large tortilla", "Shredded cheese", "Cooked chicken or beans", "Salsa", "Sour cream"]
    },
    {
        title: "Overnight Oats",
        description: "Prepare the night before and grab it on your way to class. No cooking needed and you can switch up the toppings every day.",
        time: "5 min prep",
        price: "Budget friendly",
        servings: "1 serving",
        ingredients: ["1/2 cup oats", "1/2 cup milk", "1 tbsp chia seeds", "Honey", "Berries or banana"]
    }
];

function renderPage() {
    const app = document.getElementById("app");

    app.innerHTML = "";

    const header = document.createElement("header");
    header.innerHTML = `
        <h1>Quick Student Recipes</h1>
        <p>Simple meals you can make on a budget</p>
    `; 

    const nav = document.createElement("nav");
    nav.innerHTML = `
        <a href="ssr.html">SSR Version</a>
        <a href="csr.html" class="active">CSR Version</a>
    `;

    const main = document.createElement("main");
    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = "Our Recipes";
    main.appendChild(sectionTitle);

    const recipesContainer = document.createElement("div");
    recipesContainer.className = "recipes";

    recipes.forEach(function(recipe) {
        const card = document.createElement("article");
        card.className = "recipe-card";

        const h3 = document.createElement("h3");
        h3.textContent = recipe.title;

        const desc = document.createElement("p");
        desc.textContent = recipe.description;

        const info = document.createElement("div");
        info.className = "info";
        info.innerHTML = `
            <span>⏱ ${recipe.time}</span>
            <span>💰 ${recipe.price}</span>
            <span>🍽 ${recipe.servings}</span>
        `;

        const ul = document.createElement("ul");
        recipe.ingredients.forEach(function(item) {
            const li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
        });

        card.appendChild(h3);
        card.appendChild(desc);
        card.appendChild(info);
        card.appendChild(ul);

        recipesContainer.appendChild(card);
    });

    main.appendChild(recipesContainer);

    const footer = document.createElement("footer");
    footer.innerHTML = `<p>Quick Student Recipes &copy; 2026 | School assignment - SSR vs CSR comparison</p>`;

    app.appendChild(header);
    app.appendChild(nav);
    app.appendChild(main);
    app.appendChild(footer);
}

document.addEventListener("DOMContentLoaded", renderPage);
