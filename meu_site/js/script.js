function mandarPostagem() {
  var caixaTexto = document.getElementById("campoTexto");
  var conteudo = caixaTexto.value;

  if (conteudo == "") {
    alert("Escreva alguma coisa antes de postar!");
  } else {
    console.log("Postagem enviada: " + conteudo);

    alert("Sua postagem foi enviada com sucesso!");
    
    caixaTexto.value = "";
  }
}
