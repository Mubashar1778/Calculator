const inputbox = document.querySelector("#inputnum");
const btns = document.querySelectorAll(".allbtns");


let calcString = "";


// Scientific & constants mapping
const scientop = {
    "sin": "Math.sin(",
    "cos": "Math.cos(",
    "tan": "Math.tan(",
    "sin⁻¹": "Math.asin(",
    "cos⁻¹": "Math.acos(",
    "tan⁻¹": "Math.atan(",
    "log": "Math.log10(",
    "In": "Math.log(",
    "√": "Math.sqrt(",
    "π": Math.PI,
    "e": Math.E,
    "^": "**",
    "x!": "factorial(",
    "x⁻¹": "1/("
};

// Arithmetic operator mapping
const arithmtop = {
    "x": "*",
    "÷": "/",
    "+": "+",
    "-": "-",
    ".": "."
};

inputbox.addEventListener('keydown', (e) => e.preventDefault());

btns.forEach(btn =>
    btn.addEventListener('click',() =>{
      const val = btn.textContent || btn.innerText;

      if(val === "AC"){
        inputbox.value = "";
        calcString = "";
        return
      }

      if(btn.classList.contains("nohover")){
        inputbox.value = inputbox.value.slice(0, -1)
        calcString = calcString.slice(0, -1);
        return;
      }

      if(val === "=") {
        calculateresult();
        return;
      }

      if (scientop[val] !== undefined) {
        if (typeof scientop[val] === "string" && scientop[val].includes("(")) {
        inputbox.value += val + "(";
        } else {
       inputbox.value += val;
      }
       calcString += scientop[val];
        return;
     }


      if(arithmtop[val] !== undefined){
        inputbox.value += val;
        calcString += arithmtop[val];
        return;
      }

      inputbox.value += val;
      calcString += val;

    })
);

function calculateresult() {
     try{
         let res = calcString;

         const open = (res.match(/\(/g) || []).length;
         const close = (res.match(/\)/g) || []).length;
        res += ')'.repeat(open-close);

        const result = eval(res);
        inputbox.value = result;
        calcString = result.toString();

     }catch{
        inputbox.value = "error"
        calcString = ""
     }
}

function factorial(n){
    if(n < 0) return NaN;
    if(n === 0) return 1;
    return n * factorial(n - 1);
};