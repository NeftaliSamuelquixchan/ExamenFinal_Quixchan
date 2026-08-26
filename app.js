
let contactos = JSON.parse(localStorage.getItem("contactosAgenda")) || [];

let formulario = document.getElementById("formularioContactos");
let listaContactos = document.getElementById("listaContactos");

function renderizarContactos(){
    listaContactos.innerHTML = "";
    contactos.forEach( function (contactos,index){
                let tarjeta = document.createElement("div");
                tarjeta.classList.add("tarjeta-contacto");

                tarjeta.innerHTML = `
                    <h3>${contactos.nombre}</h3>
                    <p><strong>Numero:</strong> ${contactos.numero}</p>
                    <p><strong>Correo:</strong> ${contactos.correo}</p>
                    <p><strong>Edad:</strong> ${contactos.edad} años</p>
                    <p><strong>Numero:</strong> ${contactos.numero}</p> 

                `;
                let btnEliminar = document.creteElement("button");
                btnEliminar.textContent = "Eliminar Contactos" ;
                btnEliminar.classList.add("btn-eliminar");

                btnEliminar.addEventListener("click", function(){
                    contactos. splice(index, 1);
                    localStorage.setItem("contactoAgenda", JSON.stringify(contactos));
                    renderizarContactos();
                });
                tarjeta.appendChild(btnEliminar);
                listaContactos.appendChild(tarjeta);
    });
}
renderizarContactos();

formulario.add.addEventListener("submit", function(evento){
    evento.preventDefaul();

    let nombre = document.getElementById("nombre").value.trim();
    let numero = document.getElementById("numero").value.trim();
    let numero = document.getElementById("correo").value.trim();
    let numero = document.getElementById("edad").value.trim();
});

 if (nombre === ""|| correo == "" || numero === ""|| edad == "" || categoria ==""){
    alert("Favor de agregar los campos.");
    return
 }

 let nuevoContacto  = {
    nombre : nombre,
    numero : numero,
    correo : correo,
    edad: edad,
    categoria : categoria, 
 };