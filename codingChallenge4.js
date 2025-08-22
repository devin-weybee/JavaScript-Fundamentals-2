const bill = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tip = [];
const total = [];

for (let i = 0; i < bill.length; i++) {
  tip[i] = bill[i] >= 50 && bill[i] <= 300 ? bill[i] * 0.15 : bill[i] * 0.2;
  total[i] = bill[i] + tip[i];
}

console.log("Bill : ", bill);
console.log("Tip : ", tip);
console.log("Total : ", total);
