const readline = require('readline');

const questions = [
  {
    text: 'If p = true, what is ¬p?',
    choices: ['T', 'F'],
    answer: 'F',
  },
  {
    text: 'If p = true and q = false, what is p ∧ q?',
    choices: ['T', 'F'],
    answer: 'F',
  },
  {
    text: 'If p = false and q = false, what is p ∨ q?',
    choices: ['T', 'F'],
    answer: 'F',
  },
  {
    text: 'If p = true and q = true, what is p ⊕ q?',
    choices: ['T', 'F'],
    answer: 'F',
  },
  {
    text: 'If p = true and q = false, what is p → q?',
    choices: ['T', 'F'],
    answer: 'F',
  },
  {
    text: 'Is the contrapositive always equivalent to the original implication?',
    choices: ['T', 'F'],
    answer: 'T',
  },
];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let score = 0;
let index = 0;

const askNext = () => {
  if (index >= questions.length) {
    console.log(`\nQuiz complete! Your score: ${score} / ${questions.length}`);
    rl.close();
    return;
  }

  const question = questions[index];
  const choicesText = question.choices.join(' / ');
  rl.question(
    `\n${index + 1}. ${question.text} (${choicesText}) `,
    (answer) => {
      const normalized = answer.trim().toUpperCase();
      if (normalized === question.answer) {
        console.log('Correct!');
        score += 1;
      } else {
        console.log(`Wrong. The correct answer is ${question.answer}.`);
      }
      index += 1;
      askNext();
    }
  );
};

console.log('Propositional Logic Quiz');
askNext();
