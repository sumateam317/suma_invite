const scene = document.getElementById("scene");
const seal = document.getElementById("seal");
const hint = document.getElementById("hint");
const sound = document.getElementById("openSound");

let opened = false;



function openEnvelope(){

    if(opened) return;

    opened = true;

    scene.classList.remove("hover");

    hint.classList.add("hide");

    scene.classList.add("opening");

    /* play sound */

    try{
        sound.play();
    }catch(error){}

    /* confetti */

    confetti({
        particleCount:150,
        spread:100,
        origin:{
            y:0.65
        }
    });

    /* reveal final image */

    setTimeout(()=>{

        scene.classList.remove("opening");

        scene.classList.add("opened");

        seal.style.display = "none";

    },900);
}



seal.addEventListener("mouseenter",()=>{

    if(opened) return;

    scene.classList.add("hover");
});

seal.addEventListener("mouseleave",()=>{

    if(opened) return;

    scene.classList.remove("hover");
});



seal.addEventListener("click",openEnvelope);



seal.addEventListener("touchstart",()=>{

    if(opened) return;

    scene.classList.add("hover");
});

seal.addEventListener("touchend",()=>{

    openEnvelope();
});