const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const questions = [
    {
q: "Which keyword is used to declare a variable that cannot be reassigned?",
choices: ["A. var", "B. const", "C. let"],
a: "B"
},
{
    q: "What is the output of typeof null in JavaScript?",
    choices: ["A. null", "B. undefined", "C. object"],
    a: "C"
},
{
    q: "What does the map() function return?",
    choices: ["A. New array", "B. Modified array", "C. A promise"],
    a: "A"
}
]
let score = 0
let index = 0
let start

function startQuizGame(){
    console.log(" Trivia Game")
    console.log("Type A, B, or C to answer .\n")
    start = Date.now()
    nextQuestion()
}
function nextQuestion(){
if(index < questions.length){
    const current = questions[index]
    console.log(`\nQuestion ${index + 1}/ ${questions.length}: ${current.q}`)
    current.choices.forEach(choices => console.log(choices))
    rl.question("Answer: ", checkAnswer)
} 
else { gameOver ()}
}
function checkAnswer (input){
    const correct = questions[index].a
    if(input === correct){
        console.log("Correct Answer")
        score++
    }
    else {
        console.log(`Incorrect Answer, correct answer: ${correct}`)
    }
    index++
    nextQuestion()
}
function gameOver(){
    const timeTaken = Math.round((Date.now()-start)/1000)
    const scorePercent = Math.round((score/questions.length)*100)
    console.log("Questions Complete")
    console.log(`Score: ${score}/${questions.length}(${scorePercent}%)`)
    console.log(`Total time: ${timeTaken}s`)
    console.log(scorePercent===100? "Excellent" : scorePercent >=50? "Good": "Fair")
    rl.close()
}
startQuizGame ()
