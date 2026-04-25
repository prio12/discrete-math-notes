// ============================================
// Introduction to Propositional Logic - Examples
// ============================================

// EXAMPLES OF PROPOSITIONS

// Example 1: A true proposition
console.log('\n--- Example 1: True Proposition ---');
const prop1 = 1 + 1 === 2; // truth value: T (True)
console.log('Proposition: 1 + 1 = 2');
console.log('Truth value:', prop1); // true

// Example 2: A false proposition
console.log('\n--- Example 2: False Proposition ---');
const prop2 = 2 + 2 === 5; // truth value: F (False)
console.log('Proposition: 2 + 2 = 5');
console.log('Truth value:', prop2); // false

// ============================================
// PROPOSITIONAL VARIABLES / STATEMENT VARIABLES
// ============================================

console.log('\n--- Propositional Variables ---');

// Variable p: "Today is Friday"
let p = true; // p = today is Friday
console.log('p (Today is Friday):', p);

// Variable q: "It is raining"
let q = false; // q = It is raining
console.log('q (It is raining):', q);

// The truth value of propositional variables can be true or false
console.log('Truth values can change:');
p = false; // Changed p to false
console.log('p after change:', p);

// ============================================
// TRUTH VALUE REPRESENTATION
// ============================================

console.log('\n--- Truth Value Representation ---');
console.log('True = T = 1 (in binary)');
console.log('False = F = 0 (in binary)');

// Converting boolean to 0 or 1
console.log('true as 1:', Number(true)); // 1
console.log('false as 0:', Number(false)); // 0

// ============================================
// NOT PROPOSITIONS - Why they fail
// ============================================

console.log('\n--- NOT Propositions (Invalid Examples) ---');

// 1. Question - cannot be true or false
console.log(
  "\n1. Question: 'What is your name?' - Not a proposition (it's a question)"
);

// 2. Command/Imperative sentence
console.log("2. Command: 'Do the work' - Not a proposition (it's a command)");

// 3. Expression with undefined value
console.log('3. Expression: x + 1 - Not a proposition (x is not defined)');
// let x;  // x is undefined
// let result = x + 1;  // Cannot determine if true or false

// 4. Not a declarative statement
console.log(
  "4. 'Bangladesh and India' - Not a proposition (not a complete statement)"
);

// 5. Subjective/ambiguous statement
console.log(
  "5. 'Rahim is the best teacher' - Not a proposition (subjective, 'best' is undefined)"
);

// 6. Pronoun not clearly defined
console.log(
  "6. 'He is a college student' - Not a proposition (who is 'He'? Not defined)"
);
