let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const genComputerChoice = () => {
    let options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
}

const drawGame = () => {
    msg.innerText = "It's a draw! Play again.";
    msg.style.backgroundColor = "orange";
}

const showWinner = (userwin,userchoice,compchoice) => {
    if (userwin) {
        msg.innerText = `You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
        userscore++;
        document.querySelector("#user-score").innerText = userscore;
    } else {
        msg.innerText = `You lose!  ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor = "red";
        compscore++;
        document.querySelector("#comp-score").innerText = compscore;
    }
}

const playGame = (userchoice) => {
    const compchoice = genComputerChoice();

    if (userchoice === compchoice) {
        drawGame();
    } else {
        let userwin = true;

        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            userwin = compchoice === "scissors" ? false : true;
        } else if (userchoice === "scissors") {
            userwin = compchoice === "rock" ? false : true;
        }

        showWinner(userwin,userchoice,compchoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});
