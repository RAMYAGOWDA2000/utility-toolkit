const {
    convertToNumber,
    normalizeBoolean,
    describeValue,
    calculateBill,
    isEligible,
    demonstrateVarScope,
    demonstrateLetScope,
    demonstrateConstReassignment,
    greet,
    welcome,
    add,
    subtract,
    multiply,
    applyOperation,
    createMultiplier,
    executeLater,
    repeat
} = require("./utils");

console.log("=== convertToNumber ===");

console.log(convertToNumber("25"));
console.log(convertToNumber("25.5"));
console.log(convertToNumber(100));
console.log(convertToNumber("hello"));
console.log(convertToNumber("25px"));


console.log("=== normalizeBoolean ===");

console.log(normalizeBoolean(true));
console.log(normalizeBoolean(false));
console.log(normalizeBoolean("true"));
console.log(normalizeBoolean("false"));
console.log(normalizeBoolean("hello"));


console.log("=== describeValue ===");

console.log(describeValue("Ramya"));
console.log(describeValue(25));
console.log(describeValue(true));
console.log(describeValue(null));


console.log("=== calculateBill ===");

console.log(calculateBill(1000, 18, 10));
console.log(calculateBill("1000", "18", "10"));
console.log(calculateBill(500, 0, 0));
console.log(calculateBill(99.99, 18, 10));
console.log(calculateBill("hello", 18, 10));
console.log(calculateBill(-100, 18, 10));


console.log("=== isEligible ===");

console.log(isEligible(20, true));
console.log(isEligible("20", "true"));
console.log(isEligible(17, true));
console.log(isEligible(18, false));
console.log(isEligible("hello", true));


console.log("=== demonstrateVarScope ===");
demonstrateVarScope();

console.log("=== demonstrateLetScope ===");
demonstrateLetScope();

console.log("=== demonstrateConstReassignment ===");
demonstrateConstReassignment();


console.log("=== greet ===");
console.log(greet("Ramya"));


console.log("=== welcome ===");
console.log(welcome("Ramya"));



console.log("=== applyOperation ===");

console.log(applyOperation(10, 5, add));
console.log(applyOperation(10, 5, subtract));
console.log(applyOperation(10, 5, multiply));


console.log("=== createMultiplier ===");

const multiplyBy5 = createMultiplier(5);

console.log(multiplyBy5(10));
console.log(multiplyBy5(3));


console.log("=== executeLater ===");

executeLater("Hello Ramya", function (message) {
    console.log(message);
});



console.log("=== repeat ===");

repeat(3, function (count) {
    console.log("Count:", count);
});