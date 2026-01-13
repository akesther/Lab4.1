let div = document.getElementById("greeting");
console.log(div);

let divqry = document.querySelector("#greeting");
console.log(divqry);
console.log(divqry.innerText);
divqry.innerText = "Goodbye!";

console.log("\n\nTask 1: Flexible String Manipulation with Functions");
let lastName = "";
let firstName = "";
let fullName = "";
function formatFullName(firstName, lastName) {
  console.log(typeof lastName);
  if (firstName === "" || lastName === "") {
    console.log("Invalid name input.");
  } else {
    firstName =
      firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    lastName =
      lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
    fullName = firstName + " " + lastName;
    // console.log(`Hello ${lastName} ${firstName}`)
    return fullName;
  }

  // return ;
}
console.log(formatFullName("firstEsther", "lastEsther"));

console.log("\n\nTask 2: Mathematical Operations with Multiple Parameters");
let price = 0;
let quantity = 0;
let taxRate = 0;
let totalCost = 0; //(price * quantity) * (1 + taxRate);
function calculateTotalCost(price, quantity, taxRate) {
  console.log("\tType of tax " + typeof taxRate); // not printing

  if (
    (typeof price != "number") &
    (typeof quantity != "number") &
    (typeof taxRate != "number")
  ) {
    console.log("Invalid input.");
  } else {
    totalCost = price * quantity * (1 + taxRate);
    console.log("totalCost is: " + totalCost);
  }
}
calculateTotalCost("10", 3, 0.5); // string is not been checked

console.log("\n\nTask 3: Functions with Conditional Logic");
let age = 0;
let isEmployed = false;
let message = "";
function checkEligibility(age, isEmployed) {
  if (age >= 18 && isEmployed) {
    message = " You are eligible";
    return message;
  } else if (age >= 18) {
    message = " You are conditionaly eligible";
    return message;
  } else {
    message = " You are not eligible";
    return message;
  }
}
console.log(checkEligibility(18, isEmployed));

console.log("\n\nTask 4: Refactoring for Reusability");
function calculateTotalCost(price, quantity, taxRate, discount = 0) {
  if (discount == 0) {
    if (
      typeof price != "number" &&
      (typeof quantity != "number") & (typeof taxRate != "number")
    ) {
      console.log("Invalid input.");
    } else {
      totalCost = price * quantity * (1 + taxRate);
      console.log("totalCost is: " + totalCost);
    }
  } else {
    if (
      typeof price != "number" &&
      (typeof quantity != "number") & (typeof taxRate != "number")
    ) {
      console.log("Invalid input.");
    } else {
      totalCost = (price * quantity - discount) * (1 + taxRate);
      console.log("totalCost is: " + totalCost);
    }
  }
}
calculateTotalCost(10, 3, 0.5);
calculateTotalCost(10, 3, 0.5, 10);

console.log("");
