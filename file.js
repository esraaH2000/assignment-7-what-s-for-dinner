
const recipes = [
  {
    name: "Koshari",
    description: "Egypt's favorite street food: rice, lentils, pasta and spicy tomato sauce",
    cuisine: "Egyptian",
    difficulty: "Medium",
    prepTime: 30,
    cookTime: 45,
    servings: 4,
    rating: 4.8,
    reviews: 512,
    ingredients: [
      "1 cup rice",
      "1 cup brown lentils",
      "1 cup short pasta",
      "1 can chickpeas, drained",
      "3 onions, sliced thin",
      "2 cups tomato sauce",
      "Garlic, vinegar and cumin",
      "Oil for frying"
    ],
    instructions: [
      "Boil the lentils in water until they are soft, then drain them.",
      "Cook the rice with a little oil and salt until fluffy.",
      "Boil the pasta according to the package, then drain.",
      "Fry the sliced onions in hot oil until golden and crispy.",
      "Cook the tomato sauce with garlic, cumin and a spoon of vinegar for 10 minutes.",
      "Layer rice, lentils, pasta and chickpeas on a plate. Top with sauce and crispy onions."
    ],
    nutrition: { calories: 620, protein: 20, carbs: 105, fat: 12, fiber: 14, sodium: 780 },
    tips: [
      "Fry the onions on medium heat so they turn crispy, not burnt",
      "Keep the oil from the onions and use it for the rice",
      "Add hot sauce (shatta) and garlic vinegar on the side",
      "Cook the lentils with a pinch of cumin for more flavor"
    ]
  },

  {
    name: "Molokhia with Chicken",
    description: "Traditional Egyptian green soup served with rice and chicken",
    cuisine: "Egyptian",
    difficulty: "Medium",
    prepTime: 20,
    cookTime: 50,
    servings: 4,
    rating: 4.9,
    reviews: 389,
    ingredients: [
      "1 whole chicken, cut in pieces",
      "500g chopped molokhia leaves",
      "6 garlic cloves",
      "1 tbsp ground coriander",
      "1 onion",
      "Salt, pepper and bay leaves",
      "Rice, to serve"
    ],
    instructions: [
      "Boil the chicken with the onion, bay leaves and salt for 40 minutes to make the broth.",
      "Take out the chicken and fry it in a pan until golden.",
      "Bring the broth back to a gentle boil and add the molokhia leaves.",
      "Cook the molokhia for 5 minutes. Do not let it boil hard.",
      "Fry the crushed garlic with coriander until golden, then add it to the pot.",
      "Serve the molokhia with rice and the fried chicken."
    ],
    nutrition: { calories: 540, protein: 42, carbs: 45, fat: 18, fiber: 6, sodium: 700 },
    tips: [
      "Do not cover the pot while the molokhia cooks",
      "Add the garlic at the end so it keeps its smell",
      "Serve it with lemon and a little vinegar and onion",
      "Use rabbit or beef broth if you want a stronger taste"
    ]
  },

  {
    name: "Chicken Shawarma Wrap",
    description: "Juicy marinated chicken wrapped with veggies and garlic sauce",
    cuisine: "Middle Eastern",
    difficulty: "Easy",
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    rating: 4.7,
    reviews: 340,
    ingredients: [
      "2 chicken breasts, sliced thin",
      "2 tbsp yogurt",
      "Shawarma spices (cumin, paprika, cardamom)",
      "2 large flatbreads",
      "Tomato and pickles",
      "Garlic sauce",
      "Lettuce"
    ],
    instructions: [
      "Mix the chicken with yogurt, spices, salt and a little oil.",
      "Let the chicken rest in the fridge for at least 15 minutes.",
      "Cook the chicken in a hot pan for about 10 minutes until golden.",
      "Warm the flatbreads for 30 seconds on each side.",
      "Spread garlic sauce on the bread, then add chicken, tomato, pickles and lettuce.",
      "Roll the wrap tightly and cut it in half."
    ],
    nutrition: { calories: 560, protein: 38, carbs: 48, fat: 22, fiber: 5, sodium: 910 },
    tips: [
      "Slice the chicken thin so it cooks fast",
      "Do not crowd the pan or the chicken will not brown",
      "Wrap the sandwich in baking paper to keep it tidy",
      "Add french fries inside for a street-style wrap"
    ]
  },

  {
    name: "Ful Medames",
    description: "Warm fava beans with olive oil, lemon and cumin",
    cuisine: "Egyptian",
    difficulty: "Easy",
    prepTime: 5,
    cookTime: 15,
    servings: 2,
    rating: 4.6,
    reviews: 275,
    ingredients: [
      "2 cups cooked fava beans",
      "2 garlic cloves, crushed",
      "Juice of 1 lemon",
      "3 tbsp olive oil",
      "1 tsp cumin",
      "Chopped tomato and parsley",
      "Baladi bread"
    ],
    instructions: [
      "Heat the fava beans in a small pot with a little water.",
      "Mash some of the beans with a spoon and leave the rest whole.",
      "Add the garlic, cumin, salt and lemon juice and stir well.",
      "Pour the beans into a bowl and add olive oil on top.",
      "Top with chopped tomato and parsley and serve with bread."
    ],
    nutrition: { calories: 390, protein: 19, carbs: 46, fat: 14, fiber: 15, sodium: 620 },
    tips: [
      "Add a spoon of tahini for a creamy version",
      "Serve with boiled eggs and pickles",
      "Use a little of the bean water to get the right thickness",
      "Add chili flakes if you like it spicy"
    ]
  }
];

function getRandomRecipe() {
  
  const randomIndex = Math.floor(Math.random() * recipes.length);
  return recipes[randomIndex];
}


function showRecipe(recipe) {
  console.log("===== " + recipe.name + " =====");
  console.log(recipe.description);
  console.log("Cuisine: " + recipe.cuisine + " | Difficulty: " + recipe.difficulty);
  console.log("Rating: " + recipe.rating + " (" + recipe.reviews + " reviews)");
  console.log("Prep Time: " + recipe.prepTime + " min | Cook Time: " + recipe.cookTime + " min | Servings: " + recipe.servings + " people");

  
  if (recipe.prepTime + recipe.cookTime > 45) {
    console.log("WARNING - Extended Preparation Time: this recipe requires more than 45 minutes. Plan accordingly!");
  }

  console.log("");
  console.log("--- Ingredients ---");
  for (let i = 0; i < recipe.ingredients.length; i++) {
    console.log((i + 1) + ". " + recipe.ingredients[i]);
  }

  console.log("");
  console.log("--- Instructions ---");
  for (let i = 0; i < recipe.instructions.length; i++) {
    console.log((i + 1) + ". " + recipe.instructions[i]);
  }

  console.log("");
  console.log("--- Nutrition ---");
  console.log("Calories: " + recipe.nutrition.calories + " kcal");
  console.log("Protein: " + recipe.nutrition.protein + "g");
  console.log("Carbohydrates: " + recipe.nutrition.carbs + "g");
  console.log("Fat: " + recipe.nutrition.fat + "g");
  console.log("Fiber: " + recipe.nutrition.fiber + "g");
  console.log("Sodium: " + recipe.nutrition.sodium + "mg");

  console.log("");
  console.log("--- Chef's Tips ---");
  for (let i = 0; i < recipe.tips.length; i++) {
    console.log("- " + recipe.tips[i]);
  }
}

function whatsForDinner() {
  const recipe = getRandomRecipe();
  showRecipe(recipe);
}

whatsForDinner();