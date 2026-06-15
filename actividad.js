document.addEventListener("DOMContentLoaded", function() {
    const comentariosDiv = document.getElementById("lista-comentarios");

    // Ejemplo: cargar comentarios simulados
    const comentarios = ["Excelente institución", "Me gusta el programa de Visual Studio Code"];
    
    comentarios.forEach(comentario => {
        let p = document.createElement("p");
        p.textContent = comentario;
        comentariosDiv.appendChild(p);
    });
});
