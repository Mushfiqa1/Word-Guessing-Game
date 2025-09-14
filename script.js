// ChatGPT Conversation Links:
// 1.https://chatgpt.com/share/67b244ec-9994-8004-a7d1-ae455b546bbb
// 2.
// Add as many links as needed

let words = ["SPACESHIP", "PIZZA", "BANANA", "ROBOT", "UNICORN", "NINJA"],
    currentWord = "",
    guessedLetters = [],
    lives = 6,
    timeLeft = 10,
    isTimeMode = false,
    timer,
    gameOn = false,
    isTimerOn = false; // here i am delaring the variables that will be used in the game

    // This selects various elements from the HTML using document.getElementById() and document.querySelectorAll():
let gameContent = document.getElementById("game-content"), // the main game area
    classicModeBtn = document.getElementById("classic-mode"), // button to start classic mode 
    timeModeBtn = document.getElementById("time-mode"), // The button to start time mode.
    wordContainer = document.getElementById("word-container"), // Where the guessed word (with underscores) is displayed.
    livesDisplay = document.getElementById("lives-count"), //Shows the number of lives remaining.
    timerDisplay = document.getElementById("timer"), // The timer area (only shown in time mode).
    timeLeftDisplay = document.getElementById("time-left"), //Displays the countdown timer.
    messageDisplay = document.getElementById("message"), //Displays win/lose messages.
    keys = document.querySelectorAll(".key"); // A collection of buttons for each letter on the virtual keyboard.

function startGame(isTimed) { // Determines if the game is in time mode.
    isTimeMode = isTimed;
    let randomIndex = Math.floor(Math.random() * words.length);
    currentWord = words[randomIndex]; // Chooses a random word from words and assigns it to currentWord.
    guessedLetters = []; // resets
    lives = 6; // resets
    timeLeft = 10; // resets
    gameOn = true; // turns the game true 
    gameContent.style.display = "block"; // displays the game content

    timerDisplay.style.display = isTimeMode ? "block" : "none"; // If time mode is on, the timer is displayed.
    livesDisplay.textContent = lives;
    messageDisplay.textContent = "";

    keys.forEach(key => key.disabled = false); // Enables all the keys on the virtual keyboard.

    updateWordDisplay();
}

function updateWordDisplay() { // clears the word container and adds underscores for each letter in the current word.
    wordContainer.innerHTML = "";
    for (let i = 0; i < currentWord.length; i++) {
        let letterSpan = document.createElement("span");
        letterSpan.textContent = "_";
        letterSpan.className = "word-underscore";
        wordContainer.appendChild(letterSpan); 
    }// appendChild() allows you to add multiple child elements (the letters or underscores) to the parent container (the word display) one at a time.
}

function handleGuess(letter) { 
    if (isTimeMode && !isTimerOn) startTimer(); // If in time mode and the timer is off, it starts the timer.
    if (guessedLetters.includes(letter)) return; // If the letter has already been guessed, it exits 
    
    guessedLetters.push(letter); // dds the guessed letter to guessedLetters.
    let correctGuess = false;
    let button = document.querySelector(`[data-key="${letter.toUpperCase()}"]`); // Finds the corresponding button and disables it.
    if (button) button.disabled = true;
    
    // Loops through currentWord
    for (let i = 0; i < currentWord.length; i++) {
        if (currentWord[i] === letter) { //If the guessed letter is found, it updates the display.
            let letterSpan = wordContainer.children[i]; 
            letterSpan.textContent = letter;
            letterSpan.className = "word-letter";
            correctGuess = true;
        }
    }
    
    if (!correctGuess) {
        lives--;
        livesDisplay.textContent = lives; // Otherwise, lives decreases.
    }
    
    checkGameStatus(); // Checks if the game has ended.
}

function checkGameStatus() {
    let allLettersGuessed = Array.from(wordContainer.children).every(span => span.textContent !== "_");
    // If all letters have been guessed or lives reach 0, the game ends.
    if (lives === 0 || (isTimeMode && timeLeft === 0)) endGame(false);// If lives reach 0 or timeLeft reaches 0 (in time mode), the player loses.
    else if (allLettersGuessed) endGame(true); // otherwise, the player wins.
}

function startTimer() { // Starts a countdown timer.
    isTimerOn = true;
    timer = setInterval(() => { // Decreases timeLeft every second.
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;
        if (timeLeft === 0) { // If timeLeft reaches 0, the game ends.
            clearInterval(timer);
            checkGameStatus();
        }
    }, 1000);
}

function endGame(isWin) { // Checks if all letters have been guessed.
    isTimerOn = false; // This line sets the isTimerOn flag to false, indicating that the timer is no longer running.
    gameOn = false; // flag to false, signaling that the game is no longer active.
    clearInterval(timer);// Stops the timer if its still running.
    messageDisplay.textContent = isWin ? "🎉 You Win!" : `💀 Game Over! The word was: ${currentWord}`;
}

classicModeBtn.addEventListener("click", () => startGame(false)); //When the button is clicked, the game starts in classic mode by calling the startGame(false) function, with false indicating no time limit.
timeModeBtn.addEventListener("click", () => startGame(true));
// Starts the game in time mode by calling the startGame(true), where true indicates that the game should have a timer.
keys.forEach(key => {
    key.addEventListener("click", event => { // Adds an event listener to each key button.
        if (gameOn) handleGuess(event.target.getAttribute("data-key").toUpperCase()); // if the game is on, it calls the handleGuess() function with the letter as an argument.
    });// If so, it calls the handleGuess function with the key's value, which is retrieved using event.target.getAttribute("data-key").toUpperCase().
});

document.addEventListener("keydown", event => { // This adds an event listener to the document to listen for any keydown event (when a key is pressed).
    if (event.key >= "a" && event.key <= "z" && gameOn) { // It checks if the key pressed (event.key) is a letter between "a" and "z".
        handleGuess(event.key.toUpperCase());
    } // If the condition is true and the game is still active (gameOn is true), it calls handleGuess with the uppercase version of the key that was pressed.
});

