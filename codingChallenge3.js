"use strict";

const BMI = [
  {
    fullName: "Mark Miller",
    mass: 78,
    height: 1.69,

    calcBMI: function () {
      this.bmi = this.mass / this.height ** 2;
      return this.bmi;
    },
  },
  {
    fullName: "John Smith",
    mass: 95,
    height: 1.95,

    calcBMI: function () {
      this.bmi = this.mass / this.height ** 2;
      return this.bmi;
    },
  },
];

BMI[0].calcBMI();
BMI[1].calcBMI();

if (BMI[0].bmi > BMI[1].bmi) {
  console.log(
    `${BMI[0].fullName}'s BMI (${BMI[0].bmi}) is higher than ${BMI[1].fullName}'s (${BMI[1].bmi})`
  );
} else {
  console.log(
    `${BMI[1].fullName}'s BMI (${BMI[1].bmi}) is higher than ${BMI[0].fullName}'s (${BMI[0].bmi})`
  );
}
