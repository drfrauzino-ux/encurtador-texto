const botao = document.getElementById("btnEncurtar");
botao.addEventListener("click", function() {
    const texto = document.getElementById("textoOriginal").value.trim();
    const limite =  Number(document.getElementById("limite").value);
    const textoCurto = texto.length > limite ? texto.slice(0, limite) + "..." : texto;
    document.getElementById("resultado").textContent = textoCurto;
});