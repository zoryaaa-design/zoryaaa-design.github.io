function checkAnswer() {
    let answer = document.getElementById("answer").value;
    let result = document.getElementById("result");
    if (answer == "earth") {
        result.textContent = "Correct! Well done!";}
        else {
        result.textContent = "Wrong answer. Try again!";}}