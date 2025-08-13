function calcularIMC(){
  //Entrada
  let ValorPeso = document.getElementById("peso").value;
  let Altura = document.getElementById("altura").value;

  //Processamento
  let imcFinal = ValorPeso / (Altura * Altura);

  // Classificação do IMC
  let calssificacao = "";

  if (imcFinal < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imcFinal < 24.9) {
    classificacao = "Peso normal";
  } else if (imcFinal < 29.9) {
    classificacao = "Sobrepeso";
  } else if (imcFinal < 34.9) {
    classificacao = "Obesidade grau 1";
  } else if (imcFinal < 39.9) {
    classificacao = "Obesidade grau 2";
  } else {
    classificacao = "Obesidade grau 3";
  }

  //Saída
  document.getElementById("resultado_imc").textContent = "O IMC é: " + imcFinal.toFixed(2);
  document.getElementById("classificacao_imc").textContent = "Classificação: " + classificacao;
}
