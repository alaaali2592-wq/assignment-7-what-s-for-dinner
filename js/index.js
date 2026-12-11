
var meals= [

    { name : "Chicken Tikka Masala",
        image :"images/chicken-tika.jpg",
        description : "Rich and creamy Indian curry with tender chicken pieces",
        prepTime: 50 ,
        cookTime: 30 ,
        servings: 4 ,
        rating: "4.7",
        reviews: "389",
        difficulty: "Intermediate",
        category: "Asian",
        ingredients: ["600g chicken breast, cubed", "1 cup plain yogurt", "2 tablespoons tikka masala paste" ,"400ml coconut cream","1 onion, diced","4 cloves garlic, minced","2 tablespoons ginger, grated","400g canned tomatoes","Fresh cilantro for garnish"],
        instructions: ["Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.", "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.", "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.", "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.","Stir in coconut cream and remaining yogurt. Add chicken back to the pan.","Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."],
        nutrition: {Calories: "450 kcal", Carbohydrates: "24 g", Fiber: "4g", Protein: "38g" , Fat: "22g" , Sodium :"60mg"},
        tips: ["Marinate chicken overnight for deeper flavor", "Use full-fat coconut cream for richest sauce" ,"Adjust spice level by varying the tikka paste amount","Serve with naan bread and basmati rice"]
    },

{
  name: "Beef Stroganoff",
  image: "images/beef.jpg",
  description: "Creamy beef and mushroom sauce served over pasta",
  prepTime: 15,
  cookTime: 25,
  servings: 4,
  rating: "4.6",
  reviews: "274",
  difficulty: "Intermediate",
  category: "Russian",
  ingredients: ["500g beef strips", "300g mushrooms, sliced", "1 onion, diced", "2 tablespoons flour", "200ml beef stock", "150ml sour cream", "2 tablespoons butter", "Salt and pepper to taste"],
  instructions: ["Melt butter in a large pan and cook the beef until browned, then set aside.", "Cook the onion and mushrooms in the same pan until soft.", "Sprinkle the flour over and stir for 1 minute.", "Pour in the stock and simmer until slightly thickened.", "Stir in the sour cream, return the beef, and heat through.", "Serve over pasta or rice."],
  nutrition: {Calories: "520 kcal", Carbohydrates: "32 g", Fiber: "3 g", Protein: "38 g", Fat: "26 g", Sodium: "540 mg"},
  tips: ["Do not overcrowd the pan when browning the beef", "Use full-fat sour cream for a richer sauce", "Add a teaspoon of mustard for extra depth"]
},
{
  name: "Vegetable Fried Rice",
  image: "images/vegetable.jpg",
  description: "Quick and colorful rice stir-fried with fresh vegetables",
  prepTime: 10,
  cookTime: 15,
  servings: 3,
  rating: "4.4",
  reviews: "198",
  difficulty: "Easy",
  category: "Asian",
  ingredients: ["3 cups cooked rice", "1 cup mixed vegetables", "2 eggs", "3 tablespoons soy sauce", "2 cloves garlic, minced", "2 tablespoons oil", "2 spring onions, sliced"],
  instructions: ["Heat the oil in a wok over high heat.", "Scramble the eggs and set aside.", "Stir-fry the garlic and vegetables for 3 minutes.", "Add the rice and soy sauce, and mix well.", "Return the eggs, add the spring onions, and serve."],
  nutrition: {Calories: "380 kcal", Carbohydrates: "52 g", Fiber: "4 g", Protein: "12 g", Fat: "12 g", Sodium: "620 mg"},
  tips: ["Use rice cooked the day before so it stays separate", "Keep the heat high so the rice fries instead of steaming", "Add the soy sauce at the edge of the wok for a deeper flavor"]
},
{
  name: "Shrimp Scampi",
  image: "images/shrimp-scampi.jpg",
  description: "Garlicky shrimp in white wine butter sauce",
  prepTime: 10,
  cookTime: 15,
  servings: 2,
  rating: "4.9",
  reviews: "512",
  difficulty: "Easy",
  category: "Seafood",
  ingredients: ["400g large shrimp, peeled", "300g linguine pasta", "6 cloves garlic, minced", "1/2 cup white wine", "4 tablespoons butter", "2 tablespoons olive oil", "Fresh parsley, chopped", "Salt, pepper and lemon juice"],
  instructions: ["Cook the linguine until al dente.", "Heat olive oil and butter, then cook the garlic for 1 minute.", "Add the shrimp and cook until pink on both sides.", "Pour in the wine and simmer for 2 minutes.", "Toss with the pasta, parsley and lemon juice, then serve."],
  nutrition: {Calories: "520 kcal", Carbohydrates: "54 g", Fiber: "3 g", Protein: "36 g", Fat: "15 g", Sodium: "620 mg"},
  tips: ["Do not overcook the shrimp, they cook very quickly", "Use good quality white wine for best flavor", "Toss the pasta in the sauce for maximum flavor absorption"]
}
]

var recipeImage = document.getElementById("recipe-image");
var recipeName = document.getElementById("recipe-name");
var recipeDescription = document.getElementById("recipe-description");
var recipeRating = document.getElementById("rating-average");
var recipeReviews = document.getElementById("rating-quantity");
var recipePrep = document.getElementById("prep-time-display");
var recipeCook = document.getElementById("cook-time-display");
var recipeServings = document.getElementById("servings-display");
var recipeDifficulty = document.getElementById("difficulty-badge");
var recipeCategory = document.getElementById("category-badge");
var ingredientsList = document.getElementById("recipe-ingredients");
var stepsList = document.getElementById("recipe-instructions");
var nutritionList = document.getElementById("recipe-nutrition");
var tipsList = document.getElementById("recipe-tips");
var timeWarning = document.getElementById("time-warning");
var tryAnotherBtn = document.getElementById("try-another-btn");
var tabButtons = document.querySelectorAll(".tab-button");
var tabContents = document.querySelectorAll(".tab-content");




function showMeal(meal) {
  recipeImage.src = meal.image;
  recipeName.innerHTML = meal.name;
  recipeDescription.innerHTML = meal.description;
  recipeRating.innerHTML = meal.rating;
  recipeReviews.innerHTML = meal.reviews;
  recipePrep.innerHTML = meal.prepTime + " min";
  recipeCook.innerHTML = meal.cookTime + " min";
  recipeServings.innerHTML = meal.servings + " people";
  recipeDifficulty.innerHTML = meal.difficulty;
  recipeCategory.innerHTML = meal.category;
  var ingredientsHTML = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsHTML += "<li>" + meal.ingredients[i] + "</li>";
  }
  ingredientsList.innerHTML = ingredientsHTML;

  var stepsHTML = "";
  for (var i = 0; i < meal.instructions.length; i++) {
    stepsHTML += "<li>" + meal.instructions[i] + "</li>";
  }
  stepsList.innerHTML = stepsHTML;

  var tipsHTML = "";
  for (var i = 0; i < meal.tips.length; i++) {
    tipsHTML += "<li>" + meal.tips[i] + "</li>";
  }
  tipsList.innerHTML = tipsHTML;

  
  nutritionList.innerHTML =
    '<li><span>Calories</span><span class="nutrient-value">' + meal.nutrition.Calories + '</span></li>' +
    '<li><span>Carbohydrates</span><span class="nutrient-value">' + meal.nutrition.Carbohydrates + '</span></li>' +
    '<li><span>Fiber</span><span class="nutrient-value">' + meal.nutrition.Fiber + '</span></li>' +
    '<li><span>Protein</span><span class="nutrient-value">' + meal.nutrition.Protein + '</span></li>' +
    '<li><span>Fat</span><span class="nutrient-value">' + meal.nutrition.Fat + '</span></li>' +
    '<li><span>Sodium</span><span class="nutrient-value">' + meal.nutrition.Sodium + '</span></li>';

     if (meal.prepTime > 45) {
    timeWarning.classList.remove("d-none");
  } else {
    timeWarning.classList.add("d-none");
  }
}

var randomIndex = Math.floor(Math.random() * meals.length);
showMeal(meals[randomIndex]);

tryAnotherBtn.addEventListener("click", function () {
  var randomIndex = Math.floor(Math.random() * meals.length);
  showMeal(meals[randomIndex]);
});

for (var i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", function () {
    var tabName = this.getAttribute("data-tab");

    for (var j = 0; j < tabContents.length; j++) {
      tabContents[j].classList.add("d-none");
    }
    document.getElementById("tab-" + tabName).classList.remove("d-none");

    for (var k = 0; k < tabButtons.length; k++) {
      tabButtons[k].classList.remove("active");
    }
    this.classList.add("active");
  });
}
