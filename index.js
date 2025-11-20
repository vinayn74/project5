const val1 = document.getElementById('value');
const btnDec = document.getElementById('b1');
const btnRes = document.getElementById('b2');
const btnInc = document.getElementById('b3');

let count = 0;
function rend(){
    val1.textContent = count;

    if (count > 0){
        val1.style.color="green";
    }
    else if (count < 0){
        val1.style.color="red";
    }
    else{
        val1.style.color="black";
    }
}
 function dec(){
    count--;
    rend();
    // console.log(count)
 }
 btnDec.addEventListener("click", dec);
 function res(){
    count = 0;
    rend();
    // console.log(count);
 }
 btnRes.addEventListener("click", res);
 function inc(){
    count++;
    rend();
    // console.log(count);
 }
 btnInc.addEventListener("click", inc)