// lib.js
const params = new URLSearchParams(window.location.search);
const n = params.get('n');
const d = parseInt(params.get('d')) || 4; // Convertir a número y valor por defecto

class Quickchart {
    constructor(d) {
        this.d = d;
    }
    
    createCadunos(){
        let cadunos = "";
        for(var i = 0; i < this.d; i++) {
            cadunos += "1,"; // Cambié "i" por "1" para valores numéricos
        }
        cadunos = cadunos.slice(0, -1);
        return cadunos;
    }
    
    generarSrcImg(){
        let url = "https://quickchart.io/chart?cht=p3&chd=t:" + this.createCadunos()
                + "&chs=500x250&chl=1/" + this.d; // Corregí "<hss>" por "&chs="
        return url;
    }
}

// Crear instancia y mostrar imagen
let q = new Quickchart(d);
document.getElementById("contenido").innerHTML = '<img src="' + q.generarSrcImg() + '" />';