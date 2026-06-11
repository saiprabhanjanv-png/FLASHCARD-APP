R=let flashcards = [
  { q: "What is HTML?", a: "Markup Language for web pages" },
  { q: "What is CSS?", a: "Used for styling web pages" },
  { q: "What is JavaScript?", a: "Programming language for web" }
];

let currentIndex = 0;

function showCard() {
  document.getElementById("question").innerText = flashcards[currentIndex].q;
  document.getElementById("answer").innerText = flashcards[currentIndex].a;
  document.getElementById("answer").classList.add("hidden");
}

function toggleAnswer() {
  document.getElementById("answer").classList.toggle("hidden");
}

function nextCard() {
  currentIndex = (currentIndex + 1) % flashcards.length;
  showCard();
}

function prevCard() {
  currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
  showCard();
}

function addCard() {
  let q = document.getElementById("newQ").value;
  let a = document.getElementById("newA").value;

  if (q && a) {
    flashcards.push({ q, a });
    alert("Card Added!");
  }
}

function deleteCard() {
  flashcards.splice(currentIndex, 1);
  if (currentIndex >= flashcards.length) currentIndex = 0;
  showCard();
}

function editCard() {
  let q = prompt("Edit Question", flashcards[currentIndex].q);
  let a = prompt("Edit Answer", flashcards[currentIndex].a);

  if (q && a) {
    flashcards[currentIndex] = { q, a };
    showCard();
  }
}

showCard();