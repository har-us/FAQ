
let buttons = document.querySelectorAll(".question-btn");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        let question = button.parentElement.parentElement;

        question.classList.toggle("active");

        if (question.classList.contains("active")) {
            button.innerHTML = "-";
        } else {
            button.innerHTML = "+";
        }

    });
});
