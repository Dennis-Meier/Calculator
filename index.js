//  Dennis Meier 
//  1 APR 2026 : 00:28
//  Calculator based on tutorial - JS


const display = document.getElementById('display');

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = ''
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}