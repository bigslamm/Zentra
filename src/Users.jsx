export const Users = [
  {
    id: 1,
    username: "john",
    password: "1234",
  },

  {
    id: 2,
    username: "mike",
    password: "1234",
  },

  {
    id: 3,
    username: "sarah",
    password: "1234",
  },

  {
    id: 4,
    username: "emma",
    password: "1234",
  },

  {
    id: 5,
    username: "alex",
    password: "1234",
  },
];

export const Products = [
  {
    id: 1,
    title: "Nike Air Max",
    price: 120,
    description: "Comfortable running shoe",
    ratings: [2, 3, 4, 5, 6],
  },

  {
    id: 2,
    title: "Adidas Runner",
    price: 90,
    description: "Lightweight sneaker",
    ratings: [],
  },

  {
    id: 3,
    title: "Puma Flex",
    price: 75,
    description: "Daily wear shoe",
    ratings: [],
  },

  {
    id: 4,
    title: "Jordan Retro",
    price: 200,
    description: "Basketball sneaker",
    ratings: [],
  },

  {
    id: 5,
    title: "New Balance 550",
    price: 150,
    description: "Classic street shoe",
    ratings: [],
  },
];

export function calculateAverage(ratings) {
  if (ratings.length === 0) return 0;

  const totalRatingsforEachProduct = ratings.reduce(
    (prev, cur) => prev + cur.rating,
    0,
  );

  return (total / ratings.length).toFixed(1);
}

const totalRatingsforEachProduct = ratings.reduce(
  (prev, cur) => prev + cur.rating,
  0,
);

console.log(Products.id);
