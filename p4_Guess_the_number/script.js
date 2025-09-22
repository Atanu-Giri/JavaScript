let randomNum = (Math.floor(Math.random() * 100 + 1));

const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const guesslot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHigh = document.querySelector('.lowOrHi')
const startOver = document.querySelector('.lastResult')

let p = document.createElement('p');

let prevGuess = [];
let numGuess = 1;
let playGame = ViewTransitionTypeSet;

if(playGame) {
    submit.addEventListener('click', function(event) {
           event.preventDefault()
            const guess = parseInt(userInput.value)
            console.log(guess)
            validateGuess(guess)
    })
}

function validateGuess(guess){
if(isNaN(guess)){
    alert("Please enter a valid number.")
} else if(guess < 1){
    alert("please enter a number greater than 1.")
} else if(guess > 100){
    alert("please enter a number less than 1.")
} else {
        prevGuess.push(guess);
        if(numGuess == 11){
            displayGuess(guess)
            displayMsg(`Game Over $ Random number was ${randomNum}`)
            endGame()
        } else{
            displayGuess(guess)
            checkGuess(guess)
        }
}
}

function checkGuess(guess) {
    if(guess === randomNum) {
        displayMsg(`You guessed it right.`)
        endGame()
    } else if(guess < randomNum){
        displayMsg(`You guessed it too small.`)
    } else if(guess > randomNum){
        displayMsg(`You guessed it too large.`)
    }

}

function displayGuess(guess) {
    userInput.value = ""
    guesslot.innerHTML += `${guess},  `
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`

}

function displayMsg(msg) {
    lowOrHigh.innerHTML = `<h2>${msg}</h2>`
}
function endGame() {
    userInput.value = ""
    userInput.setAttribute("disabled", "")
    p.classList.add("button")
    p.innerHTML = `<h2 id="newGame">Start new game.</h2>`
    startOver.appendChild(p)
    playGame = false
    newGame();

}
function newGame(){
    const newGameButton = document.querySelector("#newGame");
    newGameButton.addEventListener("click", function(event){
      randomNum = (Math.floor(Math.random() * 100 + 1));
      prevGuess = []
      numGuess = 1
      guesslot.innerHTML = ""
      remaining.innerHTML = `${11 - numGuess}`
      userInput.removeAttribute("disabled")
      startOver.removeChild(p)
      playGame = true

    })
}