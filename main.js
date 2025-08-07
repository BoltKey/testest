const startDeck = [1, 2, 1, 3, 1]
const restDeck = [4, 2, 2, 3, 2, 1, 3, 1, 4, 1, 1, 4, 3, 4, 4, 1, 5, 2, 5, 2, 3, 2, 2]

let startTime = 0;
let problemStartTime = 0;
let endTime = 0;
let correctAnswer = 0;
let totalCorrect = 0;
let totalAnswers = 0;
let useNumbers = false;
const correctTimes = [];
const wrongTimes = [];

function updateTimer() {
  window.requestAnimationFrame(updateTimer);
  if (endTime !== 0) return; // Stop updating if the drill is finished
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  document.querySelector(".timer").textContent = `Time: ${elapsed} seconds`;
  if (elapsed >= 60 && endTime === 0) {
    endTime = Date.now();
    document.querySelector(".timer").textContent = `Time's up! Total correct: ${totalCorrect} out of ${totalAnswers}. Average correct answer time: ${(correctTimes.reduce((a, b) => a + b, 0) / totalCorrect).toFixed(2)} ms. Average wrong time: ${(wrongTimes.reduce((a, b) => a + b, 0) / wrongTimes.length).toFixed(2)} ms.`;
    document.querySelector(".start-button").disabled = false;
    document.querySelector(".buttons").style.display = 'none';
    return;
  }
}



function setupUI() {
  for (let res = 1; res < 10; res++) {
    const button = document.createElement('button');
    button.textContent = `${res}`;
    button.addEventListener('click', () => {
      console.log(`Drill ${res} clicked`);
      recordAnswer(res);
    });
    document.querySelector(".buttons").appendChild(button);
  }
  document.addEventListener('keydown', (event) => {
    if (event.key >= '1' && event.key <= '9') {
      console.log(`Key ${event.key} pressed`);
      recordAnswer(parseInt(event.key));
    }
  });
  document.querySelector(".start-button[data-variant='icons']").addEventListener('click', () => {
    console.log("Start button (icons) clicked");
    useNumbers = false;
    start();
  });
  document.querySelector(".start-button[data-variant='numbers']").addEventListener('click', () => {
    console.log("Start button (numbers) clicked");
    useNumbers = true;
    start();
  });
}

function main() {
  console.log("Drill count app started");
  setupUI();
  updateTimer();
}

function recordAnswer(n) {
  totalAnswers++;
  let drillCont = document.querySelector("#drill-container");
  if (n === correctAnswer) {
    totalCorrect++;
    correctTimes.push(Date.now() - problemStartTime);
    drillCont.classList.add("correct");
  }
  else {
    wrongTimes.push(Date.now() - problemStartTime);
    drillCont.classList.add("wrong");
  }
  window.setTimeout(() => {
    drillCont.classList.remove("correct", "wrong");
  }, 300);
  cleanDrills();
  window.setTimeout(() => {
    createProblem();
  }, 1000);
}

function cleanDrills() {
  for (let slot of document.querySelectorAll(".drill-slot")) {
    slot.innerHTML = ""; // Clear previous drills
  }
}

function createProblem() {
  cleanDrills();
  problemStartTime = Date.now();
  let cards = [];
  do {
    cards = []; // Reset cards for each problem
    let totalCards = Math.floor(Math.random() * 1) + 3; // Randomly choose 1 to 3 cards
    let startCardsAmt = Math.floor(Math.random() * 3) + 1; // Randomly choose 1 to 3 cards from startDeck
    let advCards = totalCards - startCardsAmt; // Randomly choose 1 to 3 cards from restDeck
    for (let i = 0; i < startCardsAmt; i++) {
      cards.push(startDeck[Math.floor(Math.random() * startDeck.length)]);
    }
    for (let i = 0; i < advCards; i++) {
      cards.push(restDeck[Math.floor(Math.random() * restDeck.length)]);
    }
  } while (cards.reduce((acc, val) => acc + val, 0) > 9); // Ensure total does not exceed 20
  cards.forEach((card, index) => {
    console.log(`Card ${index + 1}: ${card}`);
    if (useNumbers) {
      let drillDiv = document.createElement('div');
      drillDiv.className = `drill drill-${card}`;
      document.querySelector("#drill-slot-" + (index + 1)).appendChild(drillDiv);
    }
    else {
      for (let i = 0; i < card; i++) {
        let drillDiv = document.createElement('div');
        drillDiv.className = `drill`;
        document.querySelector("#drill-slot-" + (index + 1)).appendChild(drillDiv);
      }
    }
  });
  correctAnswer = cards.reduce((acc, val) => acc + val, 0);
}

function start() {
  startTime = Date.now();
  endTime = 0;
  totalCorrect = 0;
  totalAnswers = 0;
  document.querySelectorAll(".start-button").forEach(button => button.disabled = true);
  createProblem();
  setupUI();
}

document.addEventListener('DOMContentLoaded', main);