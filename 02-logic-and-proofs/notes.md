# Introduction to Propositional Logic

## What is a Proposition?

A **proposition** is a declarative statement that is either **true (T)** or **false (F)** but not both.

### Examples of Propositions:

- `1 + 1 = 2` → truth value: **T**
- `2 + 2 = 5` → truth value: **F**

**Note:** True = T = 1 ; False = F = 0

## Not Propositions (Examples):

- "What is your name?" (a question)
- "Do the work" (command/imperative sentence)
- `x + 1` (not a constant or undefined value) → because x's value is not defined here
- "Bangladesh and India" (not a statement)
- "Rahim is the best teacher" (not a statement) → there's a question "best"? Based on what?
- "He is a college student." (He is not defined)

## Propositional Variables / Statement Variables:

- Today is Friday → **p** = today is Friday
- It is raining → **q** = it is raining

**Note:** The truth value of a **propositional variable** can be true or false.

## Compound Proposition

A **compound proposition** is a proposition formed by combining two or more **simple propositions**.

### Connectives

The **logical operators** that are used to form compound propositions are called **connectives**.

| Symbol | Math Name                   | English Name       |
| ------ | --------------------------- | ------------------ |
| ¬      | Negation                    | NOT                |
| ∨      | Disjunction                 | OR                 |
| ∧      | Conjunction                 | AND                |
| ⊕      | Exclusive Or (XOR)          | OR... but not both |
| →      | Implication                 | If... then         |
| ↔      | Equivalence (Biconditional) | If and only if     |

## Now let's learn about the connectives one by one.

1. Negation (NOT)

Example: Today is Friday.
Negation: Today is not Friday.

Truth table:

| p   | ¬p  |
| --- | --- |
| T   | F   |
| F   | T   |

Few examples of negation:

- "6 is negative" becomes "6 is not negative."
- "2 + 1 = 3" becomes "2 + 1 is not equal to 3."

2. And / Conjunction (∧)

Example: Today is Friday and it is raining.
Symbolic form: p ∧ q

Truth table:

| p   | q   | p ∧ q |
| --- | --- | ----- |
| T   | T   | T     |
| T   | F   | F     |
| F   | T   | F     |
| F   | F   | F     |

Note: For conjunction, the result is true only when both inputs are true.

3. Disjunction / Or (∨)

Example: Today is Friday or it is raining.
Symbolic form: p ∨ q

Truth table:

| p   | q   | p ∨ q |
| --- | --- | ----- |
| T   | T   | T     |
| T   | F   | T     |
| F   | T   | T     |
| F   | F   | F     |

Note: For disjunction, the result is false only when both inputs are false.

4. Exclusive Or / XOR (⊕)

Example: Students who have taken calculus or CSE, but not both, can take this class.
Symbolic form: p ⊕ q

Also compare with normal OR:

- "Students who have taken calculus or CSE can take this class." means p ∨ q.
- "Students who have taken calculus or CSE and not both can take this class." means p ⊕ q.

Truth table:

| p   | q   | p ⊕ q |
| --- | --- | ----- |
| T   | T   | F     |
| T   | F   | T     |
| F   | T   | T     |
| F   | F   | F     |

Note: For XOR, the result is true when an odd number of inputs are true.
Yes: if the number of true inputs is odd, the XOR output is true.

5. Conditional statement / Implication (→)

Let p be: Today is holiday.
Let q be: The store is closed.

Symbolic form: p → q

Truth table:

| p   | q   | p → q |
| --- | --- | ----- |
| T   | T   | T     |
| T   | F   | F     |
| F   | T   | T     |
| F   | F   | T     |

Note: A conditional statement is false only when p is true and q is false. (TF)

Different ways to express p → q:

1. "If p, then q."
   - Example: "If I am elected, then I will lower taxes."
2. "If p, q."
   - Example: "If it is below freezing, it is also snowing."
3. "p is sufficient for q."
   - Example: "Driving over 65 miles per hour is sufficient for getting a speeding ticket."
4. "q if p."
   - Example: "Maria will get a good job if she learns discrete mathematics."
5. "q when p."
   - Example: "Maria will find a good job when she learns discrete mathematics."
6. "q unless ¬p."
   - Example: "Maria will find a good job unless she does not learn discrete mathematics."

Other equivalent phrases for p → q:

- "q is necessary for p."
- "q follows from p."
- "A sufficient condition for q is p."
- "p only if q."

6. Converse, Inverse, and Contrapositive

These three forms come from the original conditional p → q by changing the order of p and q and by negating one or both parts.

- Converse: q → p (swap p and q)
- Inverse: ¬p → ¬q (negate both p and q)
- Contrapositive: ¬q → ¬p (swap and negate both)

Example:

- p: I am in Sylhet.
- q: I am in Bangladesh.

Then:

- Original: If I am in Sylhet, then I am in Bangladesh.
- Converse: If I am in Bangladesh, then I am in Sylhet.
- Inverse: If I am not in Sylhet, then I am not in Bangladesh.
- Contrapositive: If I am not in Bangladesh, then I am not in Sylhet.

Truth table for original, converse, inverse, and contrapositive:

| p   | q   | p → q | q → p | ¬p → ¬q | ¬q → ¬p |
| --- | --- | ----- | ----- | ------- | ------- |
| T   | T   | T     | T     | T       | T       |
| T   | F   | F     | T     | F       | F       |
| F   | T   | T     | F     | T       | T       |
| F   | F   | T     | T     | T       | T       |

Note:

- The converse and inverse are not always equal to the original statement.
- The contrapositive is always logically equivalent to the original statement.
