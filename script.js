const display=document.getElementById("display");
function appendValue(val){
    display.value += val;
}
function clearDisplay(){
    display.value = "";
}
function calculate(){
    try{
        display.value = eval(display.value);
    } catch{
        display.value = " Syntax Error";
    }
}
function deleteLast() {
    display.value = display.value.slice(0, -1);
}