/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

function calcularIMC() {

    // Obtener los datos ingresados
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let resultado = document.getElementById("resultado");

    // Validar los datos
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.style.display = "block";
        resultado.innerHTML = "Por favor, ingrese un peso y una altura válidos.";
        return;
    }

    // Calcular el IMC
    let imc = peso / (altura * altura);

    let interpretacion = "";

    if (imc < 18.5) {
        interpretacion = "Por debajo del rango de referencia";
    } 
    else if (imc < 25) {
        interpretacion = "Dentro del rango de referencia";
    } 
    else if (imc < 30) {
        interpretacion = "Por encima del rango de referencia";
    } 
    else {
        interpretacion = "Fuera del rango de referencia";
    }

    // Mostrar 
    resultado.style.display = "block";

    resultado.innerHTML = `
        <h3>Resultado del IMC</h3>
        <p>IMC: ${imc.toFixed(2)}</p>
        <p>Interpretación: ${interpretacion}</p>
    `;
}
