const prices: number[] = [29.99, 9.99, 15.99, 49.99, 7.99, 15.99];

let total = 0;
let highest = 0;

for (const price of prices) {
  total += price;
  if (price > highest) {
    highest = price;
  }
}

console.log(`Products: ${prices.length}`);
console.log(`Total: ${total.toFixed(2)}`);
console.log(`Highest: ${highest}`);