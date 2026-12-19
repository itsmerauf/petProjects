  const gameObjects = [ "Rock", "Paper", "Scissors" ];
  const rockBtn = document.querySelector(".rock");
  const paperBtn = document.querySelector(".paper");
  const scissorsBtn = document.querySelector(".scissors");
  const resetBtn = document.querySelector(".resetBtn");
  const playersChoice = document.querySelector(".userChoice");
  const computersChoice = document.querySelector(".computerChoice");
  const playerScore = document.querySelector( ".userScore" );
  const computerScore = document.querySelector( ".computerScore" );
  const resultMsg = document.querySelector(".gameResultMsg");
  
  let playersScore = 0;
  let computersScore = 0;
  let round = null;
  let gameOver = false;

  // ---- Name Changer ---- //
 function nameChanger() {
  const nameOnTheCoverPage = document.querySelector(".welcomeTxt");
  const playersName = document.querySelector(".player");

  const input = prompt("What's your name?", "Player");
  const name = input && input.trim() ? input.trim() : "Player";
  const formatted = name[0].toUpperCase() + name.slice(1);

  nameOnTheCoverPage.textContent = `Welcome ${formatted}!`;
  playersName.textContent = formatted;
  return formatted;
}

  let namePicker = nameChanger();
  
  // ---- Set the Round ---- //
  function setRound() {
  const n = parseInt(prompt("How many rounds do you want to play?", "3"), 10);
  round = Number.isInteger(n) && n > 0 ? n : 3;
}

  setRound();
  // ---- Cover Page Toggler ---- //
  function coverPageToggle() {
  const gameCover = document.querySelector(".coverPage");
  const playBtn = document.querySelector(".startBtn");
  
  playBtn.addEventListener("click", () => {
    gameCover.classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      gameCover.classList.add("hidden");
    }
  });
  };
  
  coverPageToggle();
  // ---- The Main Game Logic ---- //
  function playerChose() { 
  
    rockBtn.addEventListener("click", () => {
      playersChoice.textContent = gameObjects[0];
      computerChose();
      determineWinner()
    })
  
    paperBtn.addEventListener("click", () => {
      playersChoice.textContent = gameObjects[1];
      computerChose();
      determineWinner()
    })
  
    scissorsBtn.addEventListener("click", () => {
      playersChoice.textContent = gameObjects[2];
      computerChose();
      determineWinner();
    })

    return playersChoice;
  };
  
  playerChose();
  
  
  function computerChose() {
  
    let randomObj = gameObjects[Math.floor(Math.random() * gameObjects.length)];
    
    computersChoice.textContent = randomObj;
    return computersChoice;
  };
  
  
  function determineWinner() {
    if (playersChoice.textContent === gameObjects[0]
       && computersChoice.textContent === gameObjects[2]
       || playersChoice.textContent === gameObjects[1]
       && computersChoice.textContent === gameObjects[0]
       || playersChoice.textContent === gameObjects[2]
       && computersChoice.textContent === gameObjects[1]) {
      resultMsg.textContent = `${namePicker[0].toUpperCase() + namePicker.slice(1)} won!`;
      scoreChanger();
    } else if (computersChoice.textContent === gameObjects[0]
              && playersChoice.textContent === gameObjects[2]
              || computersChoice.textContent === gameObjects[1]
              && playersChoice.textContent === gameObjects[0]
              || computersChoice.textContent === gameObjects[2]
              && playersChoice.textContent === gameObjects[1]) {
      resultMsg.textContent = "Computer won!";
      scoreChanger();
    } else {
      resultMsg.textContent = "It's a tie!";
    }
  };

  // ---- Score Changer ---- //
  function scoreChanger() {

    if (playersChoice.textContent === gameObjects[0]
       && computersChoice.textContent === gameObjects[2]
       || playersChoice.textContent === gameObjects[1]
       && computersChoice.textContent === gameObjects[0]
       || playersChoice.textContent === gameObjects[2]
       && computersChoice.textContent === gameObjects[1]) {
      playersScore++;
      playerScore.textContent = playersScore;
    } else if (computersChoice.textContent === gameObjects[0]
              && playersChoice.textContent === gameObjects[2]
              || computersChoice.textContent === gameObjects[1]
              && playersChoice.textContent === gameObjects[0]
              || computersChoice.textContent === gameObjects[2]
              && playersChoice.textContent === gameObjects[1]) {
      computersScore++;
      computerScore.textContent = computersScore;
    }

    if (playersScore === round) {
      resultMsg.textContent = `${namePicker[0].toUpperCase() + namePicker.slice(1)} wins the game!`;
      confetti({
        position: { x: 0, y: 100 },
        count: 1500,
        size: 1.5,
        velocity: 500,
        fade: false,
        color: ["#9b06ff", "#06ffb3", "#ff06b5", "#ffb306", "#06b3ff"]
      });

      gameOver = true;
      rockBtn.disabled = true;
      paperBtn.disabled = true;
      scissorsBtn.disabled = true;

      setTimeout(() => {
        playersScore = 0;
        computersScore = 0;
        playerScore.textContent = playersScore;
        computerScore.textContent = computersScore;
        playersChoice.textContent = "";
        computersChoice.textContent = "";
        resultMsg.textContent = "";
        rockBtn.disabled = false;
        paperBtn.disabled = false;
        scissorsBtn.disabled = false;
        gameOver = false;
      }, 3000);      
      
    } else if (computersScore === round) {
      resultMsg.textContent = "Computer wins the game!";
      
      gameOver = true;
      
      rockBtn.disabled = true;
      paperBtn.disabled = true;
      scissorsBtn.disabled = true;

      setTimeout(() => {
        playersScore = 0;
        computersScore = 0;
        playerScore.textContent = playersScore;
        computerScore.textContent = computersScore;
        playersChoice.textContent = "";
        computersChoice.textContent = "";
        resultMsg.textContent = "";
        rockBtn.disabled = false;
        paperBtn.disabled = false;
        scissorsBtn.disabled = false;
        gameOver = false;
      }, 3000); 
    }
  }
  
  function resetGame() {
    resetBtn.addEventListener("click", () => {
      playersScore = 0;
      computersScore = 0;
      playerScore.textContent = playersScore;
      computerScore.textContent = computersScore;
      playersChoice.textContent = "";
      computersChoice.textContent = "";
      resultMsg.textContent = "";
    })
  }
  
  resetGame();