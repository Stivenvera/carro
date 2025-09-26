let fondo = document.querySelector(".fondo");
let polvo = document.querySelector(".polvo");
let llanta1 = document.querySelector(".llanta1");
let llanta2 = document.querySelector(".llanta2");
let luz = document.querySelector(".luz")
let animando=false;

fondo.addEventListener("click",movimientos )

function movimientos(){
    let control= true
    while(control){
        if(!animando){
            //activar animaciones
      fondo.classList.add("fondo-move")
    llanta1.classList.add("llanta-move")
    llanta2.classList.add("llanta-move")
    polvo.classList.add("polvo-move")
    polvo.classList.remove("oculto")
    luz.classList.add("luz-move")
    luz.classList.remove("oculto")
   }else{
    //desactivar animaciones
      fondo.classList.remove("fondo-move")
    llanta1.classList.remove("llanta-move")
    llanta2.classList.remove("llanta-move")
    polvo.classList.remove("polvo-move")
    polvo.classList.add("oculto")
    luz.classList.remove("luz-move")
    luz.classList.add("oculto")
   }
   animando= !animando
   control= false
    }
   
}

