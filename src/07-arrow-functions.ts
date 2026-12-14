// Función normal
function doubleNormal(n: number): number {
  return n * 2;
}

// La misma, como arrow function
const doubleArrow = (n: number): number => {
  return n * 2;
};

// Si solo tiene un return, se puede escribir en una línea
const doubleShort = (n: number): number => n * 2;



interface Product {
  username: string;
  price: number;
}

const products: Product[] = [
  { username: "Sauce Labs Backpack", price: 29.99 },
  { username: "Sauce Labs Bike Light", price: 9.99 },
  { username: "Sauce Labs Bolt T-Shirt", price: 15.99 },
  { username: "Sauce Labs Fleece Jacket", price: 49.99 },
  { username: "Sauce Labs Onesie", price: 7.99 },
  { username: "Test.allTheThings() T-Shirt (Red)", price: 15.99 },
];

const formatPrice = (price: number): string => `$${price.toFixed(2)}`;

const expensiveProducts = products.filter((product) => product.price < 20);

for (const product of expensiveProducts) {
  console.log(`${product.username} - ${formatPrice(product.price)}`);
}