// console.log('Bienvenido');

var lienzo = document.getElementById("lienzo");
var ctx = lienzo.getContext("2d");

function exhibirlineas(){
    var x = 0;
    while(x < 400){
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(400, 300 - x);
        ctx.stroke();
        x = x + 10;
    }
}