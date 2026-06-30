const display = document.querySelector(".display");
const buttons = document.querySelectorAll("input[type='button']");

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        if (button.value == "AC") {
            display.value = "";
        }
        else if(button.value=="⌫"){
            display.value= display.value.slice(0,-1);
        }
            else if(button.value=="="){
                  try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
               
            }
     else {
            display.value = display.value+ button.value;
        }
     
    });
});