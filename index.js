function volumeCilindro(raio, altura) {
    console.log("Cálculo do volume do cilindro realizado."); 
    return Math.PI * Math.pow(raio, 2) * altura;  
}
function volumeTroncoCone(raioMaior, raioMenor, altura) {
    if (raioMaior <= 0 || raioMenor <= 0 || altura <= 0) {
        throw new Error("Todos os valores devem ser positivos."); 
       
    }
    return (1 / 3) * Math.PI * altura * 
           (Math.pow(raioMaior, 2) + raioMaior * raioMenor + Math.pow(raioMenor, 2));
}


const cilindro = volumeCilindro(3, 10).toFixed(2);
const troncoCone = volumeTroncoCone(5, 3, 7).toFixed(2);


document.getElementById("resultado").innerHTML = `
    <p>Volume do cilindro: ${cilindro}</p>
    <p>Volume do tronco de cone: ${troncoCone}</p>
`;

console.log("Volume do cilindro:", cilindro);
console.log("Volume do tronco de cone:", troncoCone);