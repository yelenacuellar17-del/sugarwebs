const frases = [
"donde encontraras ricos postres y disfrutar en familia",
"los mejores sabores para tus momentos especiales",
"postres artesanales hechos con amor"
];

let i = 0;

setInterval(() => {

i++;

if(i >= frases.length){
i = 0;
}

document.querySelector(".hero-text").textContent = frases[i];

}, 5000);