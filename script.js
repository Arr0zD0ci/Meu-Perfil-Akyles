function alternarTema() {
    document.body.classList.toggle("dark");
}





function mostrarSecao(id) {
    const secoes = document.querySelectorAll(".secao");
    secoes.forEach(secao => {
        secao.classList.remove("ativa");
    });

    document.getElementById(id).classList.add("ativa");
}








document.querySelectorAll(".galeria-grid img").forEach(img => {
    img.addEventListener("click", function() {
        document.getElementById("modal").style.display = "flex";
        document.getElementById("imagemModal").src = this.src;
    });
});








function fecharModal() {
    document.getElementById("modal").style.display = "none";
}






