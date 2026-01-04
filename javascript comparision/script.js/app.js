// computer guesses secret number from 1 to 100
let secretNumber = 89;

function checkGuess() {

    let userGuess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    // clear old message style
    message.style.color = "black";

    // validation first
    if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)) {
        message.innerHTML = "Please enter a number between 1 and 100";
        message.style.color = "red";
        return;
    }

    // comparison
    if (userGuess > secretNumber) {
        message.innerHTML = "Bohot zyada hai <br> thora kam guess karo";
    }
    else if (userGuess < secretNumber) {
        message.innerHTML = "Bohot kam hai <br> thora zyada guess karo";
    }
    else {
        message.innerHTML = "🎉 Very nice guess! <br> Yehi number hai: " + secretNumber;
        message.style.color = "green";
    }
}
