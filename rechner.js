const buttons = document.querySelectorAll('#box button');
const display = document.getElementById('display')
 
let input = "";

buttons.forEach(btn => {
    btn.addEventListener('click', () => {

        const value = btn.innerText;

        if (value === "="){
            try {
                input = eval(input);
                display.innerText = input;
            } catch {
                display.innerText = "Error"
                input = "";
            }
            return;
        }
        if (value === "CE"){
            input = "";
            display.innerText = "";
            return;
        }

         input += value;
         display.innerText = input
        
    });
});