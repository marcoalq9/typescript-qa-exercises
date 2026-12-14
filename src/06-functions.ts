function calculateItemTotal(prices: number[]): number {
    let total = 0; 
    for (const price of prices) {
        total += price;
    }
    return total;
}

const itemTotal = calculateItemTotal([29.99, 15.99]);


function calculateTax(total: number, taxRate: number = 0.08 ): number {
    return total * taxRate;
}

console.log(`Item total: $${itemTotal.toFixed(2)}`);
const tax = calculateTax(itemTotal, 0.08);
console.log(`Tax: $${tax.toFixed(2)}`); 
console.log(`Total: $${(itemTotal + tax).toFixed(2)}`);
