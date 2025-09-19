let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");  //assuming elements have class-choices
const msg= document.querySelector("#msg");
const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");

const genCompChoice= ()=>{
    const options=["rock","paper","scissors"];
 const randIdx=Math.floor(Math.random()*3);
 return options[randIdx];
}
const drawGame=() => {
   // console.log("game was draw.");
    msg.innerText="Game was Draw. Play again";
     msg.style.backgroundColor="#081b31";
};

const showWinner=(userWin ,userChoice,compChoice )=>{
    if(userWin){
        userScore++;
        userScorePara.innerText= userScore;
      //  console.log("you win!");
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorePara.innerText= compScore;
       // console.log("you lose");
         msg.innerText=`You lose. ${compChoice} beats your ${userChoice}`;
          msg.style.backgroundColor="red";
    }
}

const playGame=(userChoice)=>{
    console.log("user choice =", userChoice);
    //generate computer choice-> modular
    const compChoice=genCompChoice();
    //console.log("comp choice=", compChoice);

    if(userChoice=== compChoice){
        drawGame();
    } else{
        let userWin=true;
        if(userChoice === "rock"){
           userWin= compChoice=== "paper"? false: true;
        } else if(userChoice==="paper"){
            userWin=compChoice=== "scissors"? false: true;
        } else{
            userWin=compChoice==="rock"? false: true;
        }
        showWinner(userWin, userChoice, compChoice);
        }
};

choices.forEach((choice)=>{      //individual div 
  //  console.log(choice);       //print choices div
    choice.addEventListener("click",()=>{    //track click event
        const userChoice=choice.getAttribute("id")
        //console.log("Choice was clicked",userChoice);
        playGame(userChoice);  //call
    });
});
