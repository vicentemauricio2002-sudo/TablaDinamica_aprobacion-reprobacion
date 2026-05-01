document.getElementById("agregar").addEventListener("click", function() {
  
  let nombre = document.getElementById("nombre").value.trim();
  let nota = parseFloat(document.getElementById("nota").value);
 
  // Validación
  if (nombre === "" || nota === "") {
    alert("Debe completar todos los campos");
    return;
  }

  if (isNaN(nota)) {
    alert("Por favor, ingrese un número válido en el campo Nota");
    return;
  }

  if (nota < 1 || nota > 7) {
    alert("La nota debe estar en el rango permitido de 1.0 a 7.0");
    return;
  }
 
  let fila = document.createElement("tr");
 
  let c1 = document.createElement("td");
  c1.textContent = nombre;
 
  let c2 = document.createElement("td");
  c2.textContent = nota;
 
  let c3 = document.createElement("td");
 
  if (nota >= 4.0) {
    c3.textContent = "Aprobado";
    c3.style.color = "green";
    c3.style.fontWeight = "bold";
  } else {
    c3.textContent = "Reprobado";
    c3.style.color = "red";
    c3.style.fontWeight = "bold";
  }
 
  fila.appendChild(c1);
  fila.appendChild(c2);
  fila.appendChild(c3);
 
  document.getElementById("tabla").appendChild(fila);
 

  document.getElementById("nombre").value = "";
  document.getElementById("nota").value = "";
});