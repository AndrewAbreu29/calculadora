function addCaracter(caracter){
    var valorInput = document.querySelector('.display').value;
    document.querySelector('.display').value = valorInput + caracter;
}
function calcular(){
    var valorInput = document.querySelector('.display').value;
    document.querySelector('.display').value = eval(valorInput);
}
function remove(){
    document.querySelector('.display').value = '';
}