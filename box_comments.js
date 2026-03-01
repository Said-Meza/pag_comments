
const d = document,
    c = console.log
    let coment = [];
    const comentarios={
        
    }

    document.addEventListener("DOMContentLoaded", () => {

    const data = localStorage.getItem("chat");

    if(data){
        comentariosrecuperados = JSON.parse(data);

        comentariosrecuperados.forEach(c => {
            const nuevo = crearComentario(c.text, c.fecha);
            document.querySelector(".comment").appendChild(nuevo);
        });
    }

});


d.addEventListener("click", (e) => {
    e.preventDefault();

    if (e.target.matches(".icon")) {
        const text = d.querySelector(".input_comment").value

        if (text === "") {
            alert("ingresa un comentario")
        } else {
            const ahora = new Date();
            const nuevo = crearComentario(text, ahora.toLocaleString())
            document.querySelector(".comment").appendChild(nuevo);
            d.querySelector(".input_comment").value = "";
            comentarios.text=text
            comentarios.fecha=ahora.toLocaleString()

            coment.push(comentarios)

            localStorage.setItem("chat", JSON.stringify(coment));

        }



    }

    if (e.target.matches(".icon_delete")) {
        e.preventDefault();

        const comentario = e.target.closest(".comentario_box");

        if (comentario) {
            comentario.remove();
        }


    }




})


function crearComentario(texto, hora) {

    const d = document;

    // Crear contenedor
    const $box = d.createElement("div");
    $box.classList.add("comentario_box");
    // Crear contenedor text
    const $boxt = d.createElement("div");
    $boxt.classList.add("box_text");

    // Crear párrafo
    const $p = d.createElement("p");
    $p.classList.add("text_comentario");
    $p.textContent = texto;
    // Crear párrafo hora
    const $pc = d.createElement("p");
    $pc.classList.add("text_hour");
    $pc.textContent = hora;

    // Crear enlace
    const $a = d.createElement("a");
    $a.href = "#";

    // Crear imagen
    const $img = d.createElement("img");
    $img.classList.add("icon_delete", "icon_eliminar");
    $img.src = "img/basura.png";
    $img.alt = "eliminar";

    // Armar estructura
    $a.appendChild($img);
    $boxt.appendChild($p);
    $boxt.appendChild($pc);
    $box.appendChild($boxt);
    $box.appendChild($a);

    return $box; // devuelve el elemento listo
}






