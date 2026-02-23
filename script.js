function irCuestionario(){
    document.getElementById("inicio").classList.remove("activa");
    document.getElementById("cuestionario").classList.add("activa");
    window.scrollTo(0,0);
}

function validar(){
    let correcto = true;
    let preguntas = document.querySelectorAll(".pregunta");

    preguntas.forEach(p => {
        let correcta = p.getAttribute("data-correcta");
        let seleccion = p.querySelector("input:checked");
        let error = p.querySelector(".error");

        if(!seleccion || seleccion.value !== correcta){
            error.textContent = "incorrecto!!";
            correcto = false;
        } else {
            error.textContent = "";
        }
    });

    if(correcto){
        document.getElementById("cuestionario").classList.remove("activa");
        document.getElementById("carta").classList.add("activa");
        window.scrollTo(0,0);
    }
}

// CREAR CORAZONES FLOTANDO
const numCorazones = 30;

for(let i = 0; i < numCorazones; i++){
    const heart = document.createElement('div');
    heart.classList.add('corazon');
    heart.textContent = '♥';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (15 + Math.random()*20) + 'px';
    heart.style.animationDuration = (5 + Math.random()*5) + 's';
    heart.style.animationDelay = (Math.random()*5) + 's';
    document.querySelector('.corazones').appendChild(heart);
}