// Generate a random number between 1 to 100
let randomNum = Math.floor(Math.random() * 100) + 1;

// Variables to target HTML elements
let guessInput = document.getElementById('guessInput');
let checkButton = document.getElementById('check');
let result = document.getElementById('result');
let restartButton = document.getElementById('restart');

checkButton.onclick = () => {
    let guess = Number(guessInput.value);

    if (guess < 1 || guess > 100) {
        result.textContent = "Enter a number between 1 to 100.";
        result.style.color = "brown";
    }
    else if (guess === randomNum) {
        result.innerHTML = "🎉<br>Congratulations!<br>You win 💗";
        result.style.color = "green";
        checkButton.disabled = true;
        restartButton.style.display = "block";
    }
    else {
        result.textContent = guess < randomNum
            ? "Too Low! Try again"
            : "Too High! Try again";
        result.style.color = "orange";
    }
};

// Restart Game
restartButton.onclick = () => {
    randomNum = Math.floor(Math.random() * 100) + 1;
    result.textContent = "";
    guessInput.value = "";
    checkButton.disabled = false;
    restartButton.style.display = "none";
};
   
guessInput.value =""; //clear input
guessInput.focus();//refocus input

//function to restart the game
restartButton.onclick= () => {
    randomNum = Math.floor(Math.random() * 100) + 1;
    result.textContent = "";
    checkButton.Disabled = false;
    checkButton.style.display = 'none';
    guessInput.focus();
}