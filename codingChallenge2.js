const bill = [125, 555, 44];
const tip = [];

const calcTip = (billAmt) => {
  if (billAmt >= 50 && billAmt <= 300) {
    return tip.push(billAmt * 0.15);
  } else {
    return tip.push(billAmt * 0.2);
  }
};

calcTip(bill[0]);
calcTip(bill[1]);
calcTip(bill[2]);

console.log("Bills : ", bill);
console.log("Tips : ", tip);

const total = [bill[0] + tip[0], bill[1] + tip[1], bill[2] + tip[2]];
console.log("Total : ", total)
