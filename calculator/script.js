 let input = document.getElementById('inputBox');
    let buttons = document.querySelectorAll('button');
    let string = "";

    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        if (value == '=') {
          try {
            string = eval(string).toString();
            input.value = string;
          } catch {
            input.value = "Error";
            string = "";
          }
        } 
        else if (value == 'C') {
          string = "";
          input.value = "";
        } 
        else {
          string += value;
          input.value = string;
        }
      });
    });
