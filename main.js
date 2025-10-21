
function getComputerChoice(){
    x = Math.random()
    if (0 <= x <= 0.3){
        return "rock";
    } 
    if (0.3 <= x <= 0.6){
        return "paper";
    }
    else{
        return "scissors";
    }

}

function getHumanChoice(x){
    let user_in = prompt(x);
    return user_in;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if(humanChoice.toLowerCase() == "rock" && computerChoice.toLowerCase() == "paper"){
        console.log("You lose, paper eats rock!");
        computerScore++;
    }
    if(humanChoice.toLowerCase() == "paper" && computerChoice.toLowerCase() == "paper"){
        console.log("Draw!");
    }
    if(humanChoice.toLowerCase() == "scissors" && computerChoice.toLowerCase() == "paper"){
        console.log(`You win, ${humanChoice} cuts ${computerChoice}!`);
        humanScore++;
    }


    if(humanChoice.toLowerCase() == "rock" && computerChoice.toLowerCase() == "rock"){
        console.log("Draw!");
    }
    if(humanChoice.toLowerCase() == "paper" && computerChoice.toLowerCase() == "rock"){
        console.log("You win" + humanChoice + " eats " + computerChoice);
        humanScore++;
    }
    if(humanChoice.toLowerCase() == "scissors" && computerChoice.toLowerCase() == "rock"){
        console.log(`You lose, ${computerChoice} crushes ${humanChoice}!`);
        computerScore++;
    }


    if(humanChoice.toLowerCase() == "rock" && computerChoice.toLowerCase() == "scissors"){
        console.log("You win " + humanChoice + " beats " + computerChoice);
        humanScore++;
    }
    if(humanChoice.toLowerCase() == "paper" && computerChoice.toLowerCase() == "scissors"){
        console.log("You lose " + computerChoice + " eats " + humanChoice);
        computerScore++;
    }
    if(humanChoice.toLowerCase() == "scissors" && computerChoice.toLowerCase() == "scissors"){
        console.log(`Draw!`);
    }
}

function playGame(){
    let i = 0;


    while (i < 2){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        console.log()
        i++;
    }
    console.log(`Final score is: ${humanScore}`)
    
}



playGame();



console.log(getComputerChoice());