
console.log("Hello, world!");
console.log("hi");

import * as maths from "./maths.js";
import { addition, subtraction } from "./maths.js";

console.log(subtraction(5, 3));         // 2
console.log(addition(5, 3));            // 8
console.log(maths.multiplication(5, 3)); // 15
console.log(maths.division(10, 2));      // 5
