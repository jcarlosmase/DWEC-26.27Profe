var centrada = document.getElementById("entrada");
centrada.addEventListener("keyup", ()=>{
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
  //alert("buscar y mostrar en el select");
  var datosXML  = xml.responseXML;
  var personal = datosXML.getElementsByTagName("persona");
  for(let i=0;i<personal.length;i++){
    console.log(personal[i].getAttribute("dni"));
  }
}