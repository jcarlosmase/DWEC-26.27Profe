var boton = document.getElementById("entrada");
boton.addEventListener("keyup", ()=>{
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
        buscar(this);
    }
  };
  xhttp.open("GET", "personal.xml", true);
  xhttp.send();
});

function buscar(xml) {
  alert("buscar y mostrar en el select");
}