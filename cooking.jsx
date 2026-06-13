const data = [
  {
    name: "Baked Salmon",
    ingredients: [
      { name: "Salmon", amount: 1, measurement: "l lb" },
      { name: "Pine Nuts", amount: 1, measurement: "cup" },
      { name: "Butter Lettuce", amount: 2, measurement: "cups" },
      { name: "Yellow Squash", amount: 1, measurement: "med" },
      { name: "Olive Oil", amount: 0.5, measurement: "cup" },
      { name: "Garlic", amount: 3, measurement: "cloves" },
    ],
    steps: [
      "Preheat the oven to 350 degrees.",
      "Spread the olive oil around a glass baking dish.",
      "Add the yellow squash and place in the oven for 30 mins.",
      "Add the salmon, garlic, and pine nuts to the dish.",
      "Bake for 15 minutes.",
      "Remove from oven. Add the lettuce and serve.",
    ],
  },

  {
    name: "Fish Tacos",
    ingredients: [
      { name: "Whitefish", amount: 1, measurement: "l lb" },
      { name: "Cheese", amount: 1, measurement: "cup" },
      { name: "Iceberg Lettuce", amount: 2, measurement: "cups" },
      { name: "Tomatoes", amount: 2, measurement: "large" },
      { name: "Tortillas", amount: 3, measurement: "med" },
    ],
    steps: [
      "Cook the fish on the grill until hot.",
      "Place the fish on the 3 tortillas.",
      "Top them with lettuce, tomatoes, and cheese.",
    ],
  },

  {
    name: "Baked Salmon and Moimoi",
    ingredients: [
      { name: "Salmon", amount: 1, measurement: "l lb" },
      { name: "Pine Nuts", amount: 1, measurement: "cup" },
      { name: "Butter Lettuce", amount: 2, measurement: "cups" },
      { name: "Yellow Squash", amount: 1, measurement: "med" },
      { name: "Olive Oil", amount: 0.5, measurement: "cup" },
      { name: "Garlic", amount: 3, measurement: "cloves" },
    ],
    steps: [
      "Preheat the oven to 3500 degrees.",
      "Spread the olive oil around a glass baking dish.",
      "Add the yellow squash and place in the oven for 30 mins.",
      "Add the salmon, garlic, and pine nuts to the dish.",
      "Bake for 15 minutes.",
      "Remove from oven. Add the lettuce and serve.",
    ],
  },
];
//Shift + Alt + F
import "./index.css";

export default function App() {
  return (
    <div>
      <Header />
      <Menu recipes={data} title="Delicious Recipes" />
    </div>
  );
}

function Header() {
  return <h1> COOKING INSTRUCTIONS</h1>;
}

function Menu() {
  // console.log(data);

  return (
    <div>
      {data.map((recipe) => (
        <Recipe recipeObj={recipe} key={recipe.name} />
      ))}
    </div>
  );
}

function Recipe({ recipeObj, name }) {
  // console.log(recipeObj.name);
  // console.log(recipeObj.ingredients);

  return (
    <li className="pizzas">
      <h1>{name}</h1>
      <div>
        <h2>
          <ul className="pizzas">
            {recipeObj.ingredients.map((ingredient, i) => (
              <li key={i}>{ingredient.name}</li>
            ))}
          </ul>
        </h2>
        <h3>
          {recipeObj.steps.map((step, i) => (
            <p key={i}>{step}</p>
          ))}
        </h3>
      </div>
    </li>
  );
}
