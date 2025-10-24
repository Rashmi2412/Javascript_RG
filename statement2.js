const day = "Wednesday";

switch (day) {
  case "Monday":
    console.log("Start of the work week!");
    break;
  case "Wednesday":
    console.log("Midweek hustle.");
    break;
  case "Friday":
    console.log("Weekend is almost here!");
    break;
  case "Sunday":
    console.log("Time to relax.");
    break;
  default:
    console.log("Just another day.");
}

// ternary statement
// if we want a single liner less complex than use this instead of if-else
let number = 7;
let result = number % 2 === 0 ? "Even" : "Odd";
console.log(result);

