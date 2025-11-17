"use script"

const questions = [
   {
     question : "What does the = operator do in JavaScript?",
     answers : [
        { text: "Compares two values", correct: false},
        { text: "Assigns value to a variable", correct: true},
        { text: "Checks for equality", correct: false},
        { text: "Declares a variable", correct: false}
    ]
   },
   {
    question : "What is the result of the expression: '5' == 5",
    answers : [
        { text: "true", correct: true},
        { text: "false", correct: false},
        { text: "undefined", correct: false},
        { text: "Throws an error", correct: false}
    ]
   },
   {
    question : "What is the difference between == and ===?",
    answers : [
        { text: "no difference", correct: false},
        { text: "=== checks value only", correct: false},
        { text: "=== checks both value and type", correct: true},
        { text: "== checks both value and type", correct: false}
    ]
   },
   {
    question : "What is the output of: let a=10, b=3; console.log(a % b)",
    answers : [
        { text: "1", correct: true},
        { text: "3", correct: false},
        { text: "0", correct: false},
        { text: "10", correct: false}
    ]
   },
   {
    question : "What is the purpose of a switch statement?",
    answers : [
        { text: "to repeat a block of code", correct: false},
        { text: "to test multiple conditions based on a single value", correct: true},
        { text: "to define a function", correct: false},
        { text: "to declare variables"}
    ]
   },
   {
    question : "What type of error occurs when a variable is misspelt",
    answers : [
        { text: "syntax error", correct: false},
        { text: "reference error", correct: true},
        { text: "type error", correct: false},
        { text: "logical error", correct: false}
    ]
   },
   {
    question : "Which of the following correctly defines a function in JS",
    answers : [
        { text: "function add(a,b) { return a + b }", correct: true},
        { text: "add(a , b) = a + b", correct: false},
        { text: "func add(a , b) {return a + b}", correct: false},
        { text: "define add(a,b) {return a + b}", correct: false}
    ]
   },
   {
    question : "What will this code log? function greet( name = 'Mary') {console.log('hello' + name)} greet()",
    answers : [
        { text: "hello undefined", correct: false},
        { text: "hello Mary", correct: true},
        { text: "hello name", correct: false},
        { text: "Error", correct: false}
    ]
   },
   {
    question : "What does the DOM represent?",
    answers : [
        { text: "a database", correct: false},
        { text: "a programming language", correct: false},
        { text: "a tree like structure of HTML elements", correct: true},
        { text: "a CSS file", correct: false}
    ]
   },
   {
    question : "How can u select an element with the id ('demo')",
    answers : [
        { text: "document.getElementbyName('demo')", correct: false},
        { text: "document.getElementsbyTag('demo')", correct: false},
        { text: "document.getElementsbyId('demo')", correct: true},
        { text: "document.querySelectorAll('demo')", correct: false}
    ]
   },
   {
    question : "Which of this is a logical error?",
    answers : [
        { text: "misspelling a variable", correct: false},
        { text: "using the wrong operator but valid syntax", correct: true},
        { text: "forgetting a closing bracket", correct: false},
        { text: "using an undefined variable", correct: false}
    ]
   },
   {
    question : "What kind of function is this? const add = (a,b) => a + b",
    answers : [
        { text: "regular function", correct: false},
        { text: "anonymous function", correct: false},
        { text: "arrow function", correct: true},
        { text: "constructor function", correct: false}
    ]
   },
   {
    question : "What statement changes the background color of the page?",
    answers : [
        { text: "document.body.style.backgroundColor= 'blue'", correct: true},
        { text: "document.style.background= 'blue'", correct: false},
        { text: "document.setBackground ('blue')", correct: false},
        { text: "body.background= 'blue'", correct: false}
    ]
   },
   {
    question : "What does document.queryselector('.classroom') do?",
    answers : [
        { text: "selects all elements with a class", correct: false},
        { text: "selects the first element with that class", correct: true},
        { text: "selects an element by Id", correct: false},
        { text: "creates a new element", correct: false}
    ]
   },
   {
    question : "What is the output? let x = 5, y = 2 console.log(x**y)",
    answers : [
        { text: "7", correct: false},
        { text: "10", correct: false},
        { text: "25", correct: true},
        { text: "32", correct: false}
    ]
   },
   {
    question : "What will be logged? let x = 8, y = 3 console.log(x / y)",
    answers : [
        { text: "2.6", correct: false},
        { text: "2", correct: false},
        { text: "2.666...", correct: true},
        { text: "3", correct: false}
    ]
   },
   {
    question : "What does the return statement do?",
    answers : [
        { text: "stops the loop", correct: false},
        { text: "Ends the function and sends a value back", correct: true},
        { text: "declares a variable", correct: false},
        { text: "starts another function", correct: false}
    ]
   },
   {
    question : "What will the code do? document.getElementById('title').style.color='red'",
    answers : [
        { text: "changes text to red", correct: true},
        { text: "changes text size", correct: false},
        { text: "Deletes the element", correct: false},
        { text: "adds a new element", correct: false}
    ]
   },
   {
    question : "What will this code output? let today = new date() console.log(today.getFullyear())",
    answers : [
        { text: "current month", correct: false},
        { text: "current date", correct: false},
        { text: "current year", correct: true},
        { text: "day of the week", correct: false}
    ]
   },
   {
    question : "What will this code output? let year = 10, birth = 7 console.log(year * birth)",
    answers : [
        { text: "10", correct: false},
        { text: "700", correct: false},
        { text: "50", correct: false},
        { text: "70", correct: true}
    ]
   }
];

const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');

let currentQuestionsIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionsIndex = 0;
    score = 0;
    nextButton.classList.add('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionsIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === 'true';
    if (isCorrect) {
        score++;
    } 
    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === 'true');
    });
    nextButton.classList.remove('hide');
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

function handleNextButton() {
    currentQuestionsIndex++;
    if (currentQuestionsIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    resetState();
    questionElement.innerText = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerText = "Restart";
    nextButton.classList.remove('hide');
    nextButton.removeEventListener('click', handleNextButton);
    nextButton.addEventListener('click', startQuiz);
}

nextButton.addEventListener('click', handleNextButton);

startQuiz();