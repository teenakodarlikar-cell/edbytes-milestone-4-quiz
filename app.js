
const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreElement = document.getElementById('score');

function render() {
  questionElement.textContent = questions[index].text;
  answersElement.replaceChildren();
  feedbackElement.textContent = '';
  scoreElement.textContent = '';
  answered = false;
  nextButton.disabled = true;

  questions[index].choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.textContent = choice;

    button.onclick = () => {
      if (answered) return;
      answered = true;

      if (choiceIndex === questions[index].answer) {
        score++;
        feedbackElement.textContent = 'Correct answer!';
      } else {
        feedbackElement.textContent = 'Incorrect answer!';
      }

      answersElement.querySelectorAll('button').forEach(btn => {
        btn.disabled = true;
      });

      nextButton.disabled = false;
    };

    answersElement.append(button);
  });
}

nextButton.onclick = () => {
  if (!answered) return;

  index++;

  if (index < questions.length) {
    render();
  } else {
    questionElement.textContent = 'Quiz completed!';
    answersElement.replaceChildren();
    feedbackElement.textContent = 'You have completed all questions.';
    nextButton.disabled = true;
    scoreElement.textContent = `Your final score: ${score}/3`;
  }
};

render();
