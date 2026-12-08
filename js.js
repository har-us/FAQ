let buttons=document.querySelector(".question-btn");

buttons.forEach(function(button) {
    buttons.addEventListener("click", function() {
        let question=button.parentElement.parentElement;
        question.classList.toggle("active");
        if(question.classList.contains("active")) {
            button.innerHTML="-";
        }   else {
                button.innerHTML="+";
        }
    });
});