const quizData = [
    {
        question: "what does HTML stand for?",
        options: [
            "Hypertext Markup Language",
            "Hyper Transfer Markup Language",
            "Hypertext Machine Language",
            "Hyperlink and Text Markup Lanuage",
        ],
        correct: 0,
    },
    {
        question: "Which CSS property is used to control the spacing between elements",
        options: [
            "Margin",
            "Padding",
            "spacing",
            "border-spacing",
        ],
        correct: 0,
    },
    {
        question: "What is the JavaScript function used to select and HTML element by its id?",
        options: [
            "document.query",
            "getElementById",
            "selectElement",
            "findElementById",
        ],
        correct: 1,
    },
    {
        question: "In React.js, which hook is used to perform side effects in a function component? ",
        options: [
            "useEffect",
            "useState",
            "useReducer",
            "useContext",
        ],
        correct: 0,
    },
    {
        question: "which HTML tag is used to create an ordered list? ",
        options: [
            "<ul>",
            "<li>",
            "<ol>",
            "<dl>",
        ],
        correct: 1,
    }
]

let answerEle = document.querySelectorAll(".answer");
let quiz = document.getElementById("quiz");
const questionEle = document.getElementById("question");
const optionElements = document.querySelectorAll("#option_1, #option_2, #option_3, #option_4")
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let answerElement = Array.from(answerEle);
let currentQuiz = 0;
let score = 0;


const loadQuiz = () => {
    const { question, options } = quizData[currentQuiz];
    questionEle.innerText = question;
    options.forEach((option, index) => {
        optionElements[index].innerText = option;
    });
}
loadQuiz();
let checkAnser = () => {
    return answerElement.findIndex(ans => ans.checked)

}

const deSelectedItem = () => {
    return answerElement.forEach(element => {
        return element.checked = false;
    });
}

next.addEventListener("click", () => {

    let testAns = checkAnser();

    const selected = answerElement.find(item => item.checked)
    if (!selected) return;

    if (testAns === quizData[currentQuiz].correct) {
        score += 1;
    }


    if (currentQuiz < quizData.length - 1) {
        
        deSelectedItem();
        currentQuiz++;
        loadQuiz();
    } else {
        quiz.innerHTML = `
        <div class="result">Your test score is ${score} / ${quizData.length}</div>
        `
    }

})


prev.addEventListener("click", () => {

if (currentQuiz > 0) {
    
    currentQuiz--;
        loadQuiz();
    }
})

