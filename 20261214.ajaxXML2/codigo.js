var centrada = document.getElementById("entrada");
var selecM = document.getElementById("lista");
centrada.addEventListener("keyup", ()=>{
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
        buscar(this);
    }
  };
  xhttp.open("GET", "./personal.xml", true);
  xhttp.send();
});

selecM.addEventListener("dblclick", ()=>{

  let seleccionado = selecM.selectedOptions[0];

  if (seleccionado) {
    centrada.value = seleccionado.value;
    selecM.style.display = "none";
  }
});

function buscar(xml) {
  //alert("buscar y mostrar en el select");
  var datosXML  = xml.responseXML;
  var personal = datosXML.querySelectorAll("persona");
  //limpio el selec
  selecM.options.length = 0;
  for(let i=0;i<personal.length;i++){
    //busco por dni, nombre, apellidos
    if(personal[i].getAttribute("dni").trim().toLowerCase().includes(centrada.value.trim().toLowerCase())
      || personal[i].querySelector("nombre").textContent.trim().toLowerCase().includes(centrada.value.trim().toLowerCase())
      || personal[i].querySelector("apellido1").textContent.trim().toLowerCase().includes(centrada.value.trim().toLowerCase())
      || personal[i].querySelector("apellido2").textContent.trim().toLowerCase().includes(centrada.value.trim().toLowerCase())){
      
        var linea = personal[i].querySelector("nombre").textContent.trim() + " "
                  + personal[i].querySelector("apellido1").textContent.trim() + " "
                  + personal[i].querySelector("apellido2").textContent.trim() + " "
                  + "(" + personal[i].getAttribute("dni").trim() + ")";

        var opcion = document.createElement("option");
        opcion.value = linea;
        opcion.textContent = linea;
        opcion.selected = false;

        selecM.appendChild(opcion);
        selecM.style.display = "block";
      }
  }
}