// Recipes
var MEALS = [
  {
    id: "carbonara",
    name: "Creamy Spaghetti Carbonara",
    description:
      "A classic Italian pasta dish with eggs, cheese, and pancetta.",
    image: "assets/img/meals/carbonara.jpg",
    imageAlt:
      "Creamy spaghetti carbonara topped with pancetta, Parmesan, and black pepper",
    difficulty: "Easy",
    cuisine: "Italian",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    rating: 4.8,
    reviews: 234,
    notice: {
      title: "Extended Preparation Time",
      text: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    },
    ingredients: [
      "400g spaghetti pasta",
      "4 large eggs, at room temperature",
      "150g pancetta or guanciale, diced",
      "100g freshly grated Parmesan cheese",
      "1 tsp freshly cracked black pepper",
      "Salt, for the pasta water",
    ],
    steps: [
      {
        title: "Boil the pasta",
        body: "Bring a large pot of salted water to a boil. Cook the spaghetti until al dente, then reserve 1 cup of pasta water before draining.",
      },
      {
        title: "Crisp the pancetta",
        body: "In a large skillet over medium heat, cook the pancetta until golden and crisp, about 5–6 minutes. Remove the pan from the heat.",
      },
      {
        title: "Whisk the sauce",
        body: "Whisk the eggs, Parmesan, and black pepper in a bowl until smooth. Stir in a splash of warm pasta water to loosen the mixture.",
      },
      {
        title: "Toss and serve",
        body: "Add the hot pasta to the skillet off the heat, pour in the egg mixture, and toss quickly until creamy. Serve right away with extra Parmesan and pepper.",
      },
    ],
    nutrition: {
      calories: { value: 520, unit: "kcal" },
      protein: { value: 28, unit: "g" },
      carbs: { value: 62, unit: "g" },
      fat: { value: 18, unit: "g" },
      fiber: { value: 3, unit: "g" },
      sodium: { value: 680, unit: "mg" },
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency.",
      "Reserve a cup of pasta water — it is the secret to a silky, glossy sauce.",
      "Take the pan off the heat before adding the eggs so the sauce stays creamy, never scrambled.",
    ],
  },
  {
    id: "chicken-alfredo",
    name: "Chicken Alfredo Primavera",
    description:
      "Fettuccine tossed in a velvety Parmesan cream sauce with chicken and fresh vegetables.",
    image: "assets/img/meals/chicken-alfredo.jpg",
    imageAlt:
      "Fettuccine Alfredo with sliced chicken, broccoli, and red bell pepper",
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    rating: 4.7,
    reviews: 189,
    notice: null,
    ingredients: [
      "400g fettuccine pasta",
      "2 chicken breasts, sliced into strips",
      "2 tbsp unsalted butter",
      "2 garlic cloves, minced",
      "240ml heavy cream",
      "100g freshly grated Parmesan cheese",
      "1 cup broccoli florets",
      "1 red bell pepper, sliced",
      "Salt and black pepper, to taste",
    ],
    steps: [
      {
        title: "Cook the fettuccine",
        body: "Boil the fettuccine in salted water until al dente. Reserve 1 cup of pasta water, then drain.",
      },
      {
        title: "Sear the chicken",
        body: "Season the chicken with salt and pepper. Melt 1 tablespoon of butter in a large skillet and cook the chicken until golden and cooked through. Set aside.",
      },
      {
        title: "Sauté the vegetables",
        body: "Add the remaining butter, garlic, broccoli, and bell pepper to the skillet. Cook for 4–5 minutes until just tender.",
      },
      {
        title: "Build the sauce",
        body: "Pour in the cream and simmer gently. Stir in the Parmesan until melted, then return the chicken to the pan.",
      },
      {
        title: "Toss and serve",
        body: "Add the fettuccine and toss until coated, loosening with pasta water as needed. Serve with extra Parmesan.",
      },
    ],
    nutrition: {
      calories: { value: 640, unit: "kcal" },
      protein: { value: 38, unit: "g" },
      carbs: { value: 58, unit: "g" },
      fat: { value: 28, unit: "g" },
      fiber: { value: 4, unit: "g" },
      sodium: { value: 720, unit: "mg" },
    },
    tips: [
      "Reserve pasta water — it helps the sauce cling to every strand.",
      "Use freshly grated Parmesan for a smoother, richer sauce.",
      "Take the sauce off the heat before adding the cheese to avoid clumping.",
    ],
  },
  {
    id: "fish-tacos",
    name: "Cajun Spiced Fish Tacos",
    description:
      "Flaky white fish with smoky Cajun spices, crunchy slaw, and lime crema in warm tortillas.",
    image: "assets/img/meals/fish-tacos.jpg",
    imageAlt: "Cajun fish tacos with cabbage slaw, avocado, and lime crema",
    difficulty: "Medium",
    cuisine: "Mexican",
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    rating: 4.6,
    reviews: 142,
    notice: null,
    ingredients: [
      "600g firm white fish fillets",
      "2 tbsp Cajun seasoning",
      "2 tbsp olive oil",
      "8 small corn tortillas",
      "2 cups shredded white cabbage",
      "1 avocado, sliced",
      "120ml sour cream",
      "1 lime, juiced",
      "Fresh cilantro, chopped",
    ],
    steps: [
      {
        title: "Season the fish",
        body: "Pat the fish dry and coat both sides with Cajun seasoning.",
      },
      {
        title: "Make the lime crema",
        body: "Stir the sour cream and half of the lime juice together. Season with a pinch of salt.",
      },
      {
        title: "Pan-sear the fish",
        body: "Heat the olive oil in a skillet over medium-high heat. Cook the fish for 3–4 minutes per side, until opaque and flaky.",
      },
      {
        title: "Warm the tortillas",
        body: "Warm the tortillas in a dry skillet for about 30 seconds per side.",
      },
      {
        title: "Assemble the tacos",
        body: "Flake the fish into the tortillas and top with cabbage, avocado, lime crema, and cilantro. Serve with lime wedges.",
      },
    ],
    nutrition: {
      calories: { value: 480, unit: "kcal" },
      protein: { value: 32, unit: "g" },
      carbs: { value: 38, unit: "g" },
      fat: { value: 22, unit: "g" },
      fiber: { value: 7, unit: "g" },
      sodium: { value: 690, unit: "mg" },
    },
    tips: [
      "Pat the fish dry so the spices stick and the fillets sear instead of steam.",
      "Warm the tortillas just before serving so they stay soft and pliable.",
      "Double up the tortillas if you like a sturdier taco.",
    ],
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    description:
      "A blistered thin-crust pizza with San Marzano tomato, fresh mozzarella, and basil.",
    image: "assets/img/meals/margherita-pizza.jpg",
    imageAlt:
      "Margherita pizza with tomato sauce, melted mozzarella, and fresh basil",
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: 25,
    cookTime: 12,
    servings: 2,
    rating: 4.9,
    reviews: 301,
    notice: {
      title: "Dough Rest Required",
      text: "Let the dough rest for at least 1 hour before stretching it.",
    },
    ingredients: [
      "1 pizza dough ball (about 250g)",
      "200g crushed San Marzano tomatoes",
      "200g fresh mozzarella, torn",
      "A handful of fresh basil leaves",
      "2 tbsp olive oil",
      "2 garlic cloves, finely grated",
      "Salt, to taste",
      "Flour, for dusting",
    ],
    steps: [
      {
        title: "Heat the oven",
        body: "Place a pizza stone or inverted baking sheet in the oven and preheat to 250°C (480°F) for at least 30 minutes.",
      },
      {
        title: "Make the sauce",
        body: "Stir the tomatoes, garlic, salt, and 1 tablespoon of olive oil together. Do not cook the sauce.",
      },
      {
        title: "Stretch the dough",
        body: "On a floured surface, stretch the dough into a thin round, leaving a slightly thicker rim.",
      },
      {
        title: "Top the pizza",
        body: "Spread the sauce over the dough, dot with mozzarella, and drizzle with the remaining olive oil.",
      },
      {
        title: "Bake and finish",
        body: "Bake for 8–12 minutes until the crust is blistered and the cheese is bubbling. Finish with fresh basil.",
      },
    ],
    nutrition: {
      calories: { value: 580, unit: "kcal" },
      protein: { value: 24, unit: "g" },
      carbs: { value: 68, unit: "g" },
      fat: { value: 24, unit: "g" },
      fiber: { value: 4, unit: "g" },
      sodium: { value: 890, unit: "mg" },
    },
    tips: [
      "A very hot oven is the secret to a crisp, blistered crust.",
      "Drain the mozzarella well so the pizza does not turn soggy.",
      "Add the basil after baking to keep it fresh and aromatic.",
    ],
  },
  {
    id: "greek-salad",
    name: "Chicken Quinoa Greek Salad",
    description:
      "A fresh Mediterranean bowl of quinoa, grilled chicken, cucumber, tomato, olives, and feta.",
    image: "assets/img/meals/greek-salad.jpg",
    imageAlt:
      "Chicken quinoa Greek salad with cucumber, tomatoes, olives, and feta",
    difficulty: "Easy",
    cuisine: "Greek",
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    rating: 4.5,
    reviews: 96,
    notice: null,
    ingredients: [
      "1 cup quinoa, rinsed",
      "2 chicken breasts",
      "1 cucumber, diced",
      "250g cherry tomatoes, halved",
      "100g feta cheese, crumbled",
      "80g Kalamata olives",
      "1/2 red onion, thinly sliced",
      "3 tbsp olive oil",
      "1 lemon, juiced",
      "1 tsp dried oregano",
    ],
    steps: [
      {
        title: "Cook the quinoa",
        body: "Simmer the quinoa in 2 cups of salted water for 15 minutes, then fluff with a fork and let cool.",
      },
      {
        title: "Grill the chicken",
        body: "Season the chicken with salt, pepper, and oregano. Grill or pan-sear until cooked through, then slice.",
      },
      {
        title: "Prepare the vegetables",
        body: "Combine the cucumber, tomatoes, red onion, and olives in a large bowl.",
      },
      {
        title: "Whisk the dressing",
        body: "Whisk the olive oil, lemon juice, and a pinch of salt together.",
      },
      {
        title: "Assemble the bowls",
        body: "Add the quinoa and chicken to the vegetables, drizzle with dressing, and top with feta.",
      },
    ],
    nutrition: {
      calories: { value: 430, unit: "kcal" },
      protein: { value: 34, unit: "g" },
      carbs: { value: 32, unit: "g" },
      fat: { value: 18, unit: "g" },
      fiber: { value: 6, unit: "g" },
      sodium: { value: 520, unit: "mg" },
    },
    tips: [
      "Rinse the quinoa before cooking to remove its bitter coating.",
      "Let the quinoa cool slightly so it does not wilt the fresh vegetables.",
      "Add the feta last so it stays in creamy chunks.",
    ],
  },
  {
    id: "salmon-risotto",
    name: "Salmon and Prawn Risotto",
    description:
      "Creamy Arborio risotto folded with seared salmon, prawns, lemon, and fresh herbs.",
    image: "assets/img/meals/salmon-risotto.jpg",
    imageAlt:
      "Creamy salmon and prawn risotto finished with lemon and fresh parsley",
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    rating: 4.7,
    reviews: 118,
    notice: {
      title: "Extended Preparation Time",
      text: "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    },
    ingredients: [
      "300g Arborio rice",
      "400g salmon fillets, cubed",
      "200g raw prawns, peeled",
      "1 small onion, finely chopped",
      "2 garlic cloves, minced",
      "1L warm fish stock",
      "120ml dry white wine",
      "50g unsalted butter",
      "50g grated Parmesan cheese",
      "1 lemon, zested and juiced",
      "Fresh parsley, chopped",
    ],
    steps: [
      {
        title: "Soften the aromatics",
        body: "Melt half of the butter in a wide pan and cook the onion and garlic until soft but not browned.",
      },
      {
        title: "Toast the rice",
        body: "Add the rice and stir for 1 minute. Pour in the wine and cook until absorbed.",
      },
      {
        title: "Add the stock",
        body: "Add the warm stock one ladle at a time, stirring often, until the rice is creamy and al dente — about 20 minutes.",
      },
      {
        title: "Cook the seafood",
        body: "Meanwhile, pan-sear the salmon and prawns in a little butter until just cooked through.",
      },
      {
        title: "Finish the risotto",
        body: "Fold in the seafood, remaining butter, Parmesan, lemon zest, and juice. Rest for 2 minutes, then serve with parsley.",
      },
    ],
    nutrition: {
      calories: { value: 610, unit: "kcal" },
      protein: { value: 40, unit: "g" },
      carbs: { value: 56, unit: "g" },
      fat: { value: 24, unit: "g" },
      fiber: { value: 2, unit: "g" },
      sodium: { value: 780, unit: "mg" },
    },
    tips: [
      "Keep the stock warm so the risotto cooks evenly.",
      "Stir often to release the rice's starch and build a creamy texture.",
      "Add the seafood at the end so it stays tender.",
    ],
  },
];

// Elements
(function () {
  "use strict";

  var meals = MEALS;
  var currentIndex = -1;

  // Ingredients
  function renderIngredients(meal) {
    var list = document.getElementById("ingredientsList");
    var index;
    var ingredient;
    var col;
    var row;
    var number;
    var label;

    if (!list) return;
    list.textContent = "";

    for (index = 0; index < meal.ingredients.length; index++) {
      ingredient = meal.ingredients[index];
      col = document.createElement("div");
      col.className = "col";

      row = document.createElement("div");
      row.className =
        "d-flex align-items-center gap-3 h-100 bg-white rounded-3 p-3 shadow-sm";

      number = document.createElement("span");
      number.className =
        "list-number bg-brand-strong text-white rounded-circle d-inline-flex align-items-center justify-content-center fw-bold flex-shrink-0";
      number.textContent = index + 1;

      label = document.createElement("span");
      label.className = "text-secondary-emphasis";
      label.textContent = ingredient;

      row.appendChild(number);
      row.appendChild(label);
      col.appendChild(row);
      list.appendChild(col);
    }
  }

  // Steps
  function renderSteps(meal) {
    var list = document.getElementById("instructionsList");
    var index;
    var step;
    var item;
    var number;
    var body;
    var title;
    var text;

    if (!list) return;
    list.textContent = "";

    for (index = 0; index < meal.steps.length; index++) {
      step = meal.steps[index];
      item = document.createElement("div");
      item.className = "d-flex align-items-start gap-3 gap-md-4";

      number = document.createElement("span");
      number.className =
        "step-number brand-gradient text-white rounded-4 d-inline-flex align-items-center justify-content-center fw-bold flex-shrink-0";
      number.textContent = index + 1;

      body = document.createElement("div");
      body.className = "pt-1";

      title = document.createElement("h3");
      title.className = "h6 fw-bold mb-1";
      title.textContent = step.title;

      text = document.createElement("p");
      text.className = "text-secondary mb-0";
      text.textContent = step.body;

      body.appendChild(title);
      body.appendChild(text);
      item.appendChild(number);
      item.appendChild(body);
      list.appendChild(item);
    }
  }

  // Tips
  function renderTips(meal) {
    var list = document.getElementById("tipsList");
    var index;
    var tip;
    var row;
    var text;
    var icon;

    if (!list) return;
    list.textContent = "";

    for (index = 0; index < meal.tips.length; index++) {
      tip = meal.tips[index];
      row = document.createElement("div");
      row.className =
        "d-flex align-items-start gap-3 p-3 p-md-4 bg-warning-subtle border-start border-4 border-warning rounded-3";

      icon = document.createElement("i");
      icon.className =
        "bi bi-check-circle-fill fs-5 text-warning-emphasis flex-shrink-0 mt-1";
      icon.setAttribute("aria-hidden", "true");

      text = document.createElement("p");
      text.className = "mb-0 text-secondary-emphasis";
      text.textContent = tip;

      row.appendChild(icon);
      row.appendChild(text);
      list.appendChild(row);
    }
  }

  // Notice
  function renderNotice(meal) {
    var notice = document.getElementById("recipe-notice");
    var title = document.getElementById("recipe-notice-title");
    var text = document.getElementById("recipe-notice-text");

    if (!notice || !title || !text) return;

    if (meal.notice) {
      title.textContent = meal.notice.title;
      text.textContent = meal.notice.text;
      notice.classList.remove("d-none");
    } else {
      notice.classList.add("d-none");
    }
  }

  // Nutrition
  function renderNutrition(meal) {
    var keys = Object.keys(meal.nutrition);
    var index;
    var key;
    var item;
    var value;
    var unit;

    for (index = 0; index < keys.length; index++) {
      key = keys[index];
      item = meal.nutrition[key];
      value = document.getElementById("nutrition-" + key);

      if (!value) continue;

      value.textContent = item.value + " ";

      unit = document.createElement("span");
      unit.className = "small fw-normal text-body-secondary";
      unit.textContent = item.unit;
      value.appendChild(unit);
    }
  }

  // Recipe
  function renderMeal(meal) {
    var pageDescription = document.getElementById("pageDescription");
    var image = document.getElementById("recipe-image");
    var difficultyStyles = {
      Easy: "bg-success-subtle text-success-emphasis",
      Medium: "bg-primary-subtle text-primary-emphasis",
      Hard: "bg-danger-subtle text-danger-emphasis",
    };
    var difficulty = document.getElementById("recipe-difficulty");
    var difficultyStyle =
      difficultyStyles[meal.difficulty] ||
      "bg-secondary-subtle text-secondary-emphasis";
    var totalTime = meal.prepTime + meal.cookTime;

    document.title = meal.name + " — What's For Dinner";

    if (pageDescription) pageDescription.content = meal.description;

    document.getElementById("recipeTitle").textContent = meal.name;
    document.getElementById("recipe-description").textContent =
      meal.description;

    image.src = meal.image;
    image.alt = meal.imageAlt;
    image.onerror = function () {
      image.onerror = null;
      image.src = "assets/img/meals/carbonara.jpg";
    };

    document.getElementById("rating-average").textContent =
      meal.rating.toFixed(1);
    document.getElementById("rating-count").textContent =
      "(" + meal.reviews + " reviews)";
    document.getElementById("prep-time").textContent = meal.prepTime + " min";
    document.getElementById("cook-time").textContent = meal.cookTime + " min";
    document.getElementById("servings").textContent = meal.servings + " people";

    difficulty.textContent = meal.difficulty;
    difficulty.className =
      "badge rounded-pill fw-semibold px-3 py-2 " + difficultyStyle;
    document.getElementById("recipe-cuisine").textContent = meal.cuisine;

    document.getElementById("total-time").textContent = totalTime + " min";
    document.getElementById("serves-count").textContent = meal.servings;
    document.getElementById("ingredients-servings").textContent = meal.servings;

    renderNotice(meal);
    renderIngredients(meal);
    renderSteps(meal);
    renderNutrition(meal);
    renderTips(meal);

    document.getElementById("recipeAnnouncement").textContent =
      "Today's suggestion is " + meal.name + ". " + meal.description;
  }

  // Random pick
  function pickRandomIndex() {
    var nextIndex;

    if (meals.length === 1) return 0;

    nextIndex = Math.floor(Math.random() * meals.length);
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * meals.length);
    }
    return nextIndex;
  }

  // ScrollSpy
  function refreshScrollSpy() {
    var instance;

    if (typeof bootstrap === "undefined" || !bootstrap.ScrollSpy) return;

    instance = bootstrap.ScrollSpy.getInstance(document.body);
    if (instance) instance.refresh();
  }

  // Animation
  function animateHero() {
    var hero = document.getElementById("recipeHero");

    if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    hero.classList.remove("recipe-refresh");
    void hero.offsetWidth;
    hero.classList.add("recipe-refresh");
  }

  // Scroll
  function scrollToTop() {
    var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.documentElement.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  // Shuffle
  function showRandomMeal(scroll) {
    currentIndex = pickRandomIndex();
    renderMeal(meals[currentIndex]);
    refreshScrollSpy();
    animateHero();

    if (scroll) {
      scrollToTop();
    }
  }

  if (!meals.length) {
    document.getElementById("recipeTitle").textContent = "No recipes yet";
    document.getElementById("recipe-description").textContent =
      "Add meals to js/app.js to start picking.";
    return;
  }

  var shuffleTop = document.getElementById("shuffleTop");
  var shuffleCta = document.getElementById("shuffleCta");

  if (shuffleTop) {
    shuffleTop.addEventListener("click", function () {
      showRandomMeal(true);
    });
  }

  if (shuffleCta) {
    shuffleCta.addEventListener("click", function () {
      showRandomMeal(true);
    });
  }

  // Start
  showRandomMeal(false);
})();
