// Create letters
const Letters = "abcdefghijklmnopqrstuvwxyz";
const Array_letters = Array.from(Letters);
let Letter_container = document.querySelector(".letters");

Array_letters.forEach(Letter => {
  let span = document.createElement("span");
  let the_letters = document.createTextNode(Letter);
  span.appendChild(the_letters);
  span.className = 'letter-box';
  Letter_container.appendChild(span);
});

// Words object
const guess_words = {
  programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
  movies: ["Prestige", "Inception", "Parasite", "Interstellar", "Whiplash", "Memento", "Coco", "Up"],
  people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
};

// Choose random category
let index_type = Object.keys(guess_words);
let random_num_index = Math.floor(Math.random() * index_type.length);
let random_name = index_type[random_num_index];
let random_value = guess_words[random_name];
let random_val = Math.floor(Math.random() * random_value.length);
let x = random_value[random_val]; // الكلمة اللي هنلعب بيها

// Show category
document.querySelector(".game_info .category span").innerHTML = random_name;

// Guess container
let lettersGuessContainer = document.querySelector(".letters-guess");
let lettersAndSpace = Array.from(x);
lettersAndSpace.forEach(letter => {
  let emptySpan = document.createElement("span");
  if (letter === ' ') {
    emptySpan.className = 'with-space';
  }
  lettersGuessContainer.appendChild(emptySpan);
});
let guessSpans = document.querySelectorAll(".letters-guess span");

// Wrong attempts
let wrongAttempts = 0;
let theDraw = document.querySelector(".hang_draw");

// Click event
document.addEventListener("click", (e) => {
  let theStatus = false;

  if (e.target.className === 'letter-box') {
    e.target.classList.add("clicked");

    let theClickedLetter = e.target.innerHTML.toLowerCase();
    let theChosenWord = Array.from(x.toLowerCase());

    theChosenWord.forEach((wordLetter, WordIndex) => {
      if (theClickedLetter == wordLetter) {
        theStatus = true;
        guessSpans.forEach((span, spanIndex) => {
          if (WordIndex === spanIndex) {
            span.innerHTML = theClickedLetter;
          }
        });
      }
    });

    if (theStatus !== true) {
      wrongAttempts++;
      theDraw.classList.add(`wrong-${wrongAttempts}`);
      document.getElementById("fail")?.play();

      if (wrongAttempts === 8) {
        endGame();
        Letter_container.classList.add("finished");
      }

    } else {
      document.getElementById("success")?.play();
    }
  }
});

// End game function
function endGame() {
  let div = document.createElement("div");
  let divText = document.createTextNode(`Game Over, The Word Is ${x}`);
  div.appendChild(divText);
  div.className = 'popup';
  document.body.appendChild(div);
}
