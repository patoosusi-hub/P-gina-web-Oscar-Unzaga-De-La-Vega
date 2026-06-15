<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $comentario = htmlspecialchars($_POST["comentario"]);
    
    // Guardar comentario en archivo de texto
    $archivo = fopen("comentarios.txt", "a");
    fwrite($archivo, $comentario . "\n");
    fclose($archivo);

    echo "Comentario guardado correctamente.";
}
?>
