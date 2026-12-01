const input = document.getElementById("recipe-id");
const button = document.getElementById("get-btn");
const statusText = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

const dishInput = document.getElementById("dish-name");
const postButton = document.getElementById("post-btn");
const postStatus = document.getElementById("post-status");
const savedArea = document.getElementById("saved");

const myDishes = [];
const dishList = document.getElementById("my-dishes");

function showMyDishes() {
  dishList.textContent = "";

  myDishes.forEach(function (name) {
    const item = document.createElement("li");
    item.textContent = name;
    dishList.appendChild(item);
  });
}

async function loadRecipe() {
  if (input.value === "") {
    statusText.textContent = "Type a number first.";
    return;
  }

  recipeArea.textContent = "";

  try {
    statusText.textContent = "Loading...";

    const response = await fetch("https://dummyjson.com/recipes/" + input.value);

    if (!response.ok) {
      statusText.textContent = "No recipe with that number.";
      return;
    }

    const recipe = await response.json();
    statusText.textContent = "";

    const card = document.createElement("div");
    card.className = "card p-3 mt-2";

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const cuisine = document.createElement("p");
    cuisine.textContent = "Cuisine: " + recipe.cuisine;

    const prepTime = document.createElement("p");
    prepTime.textContent = "Prep time: " + recipe.prepTimeMinutes + " minutes";

    card.appendChild(title);
    card.appendChild(cuisine);
    card.appendChild(prepTime);

    recipeArea.appendChild(card);
    input.value = "";
  } catch (error) {
    statusText.textContent = "Can't reach the recipe server.";
  }
}

async function addDish() {
  if (dishInput.value === "") {
    postStatus.textContent = "Type a dish name first.";
    return;
  }

  savedArea.textContent = "";

  try {
    postStatus.textContent = "Sending...";

    const response = await fetch("https://dummyjson.com/recipes/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: dishInput.value })
    });

    if (!response.ok) {
      postStatus.textContent = "The server didn't add it. Try again.";
      return;
    }

    const newDish = await response.json();
    postStatus.textContent = "";
    console.log(newDish);

    const message = document.createElement("p");
    message.className = "alert alert-success";
    message.textContent = 'Added "' + newDish.name + '" as recipe #' + newDish.id + " (practice server: not really saved)";
    savedArea.appendChild(message);

    myDishes.push(newDish.name);
    showMyDishes();

    dishInput.value = "";
  } catch (error) {
    postStatus.textContent = "Can't reach the recipe server. Check your internet.";
  }
}

button.addEventListener("click", loadRecipe);
postButton.addEventListener("click", addDish);