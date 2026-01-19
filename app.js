const form = document.getElementById("formulario");
const mensajes = document.getElementById("mensajes");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const errores = [];

  const nombre = document.getElementById("nombre").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value;
  const pass2 = document.getElementById("password2").value;
  const edadTxt = document.getElementById("edad").value;
  const condiciones = document.getElementById("condiciones").checked;

  // Nombre y apellidos
  if (nombre.length === 0) errores.push("Nombre vacío.");
  else if (nombre.length < 3) errores.push("Nombre: mínimo 3 caracteres.");

  if (apellidos.length === 0) errores.push("Apellidos vacíos.");
  else if (apellidos.length < 3) errores.push("Apellidos: mínimo 3 caracteres.");

  // Email
  const arroba = email.indexOf("@");
  const punto = email.lastIndexOf(".");

  if (arroba === -1) errores.push("Email: falta la @.");
  if (punto === -1) errores.push("Email: falta el punto.");
  if (arroba !== -1 && punto !== -1 && punto < arroba) {
    errores.push("Email: el punto debe ir después de la @.");
  }

  // Contraseñas
  if (pass.length < 6) errores.push("Contraseña: mínimo 6 caracteres.");
  if (pass !== pass2) errores.push("Las contraseñas no coinciden.");

  // Edad (0-120)
  const edad = Number(edadTxt);
  if (edadTxt === "") errores.push("Edad vacía.");
  else if (isNaN(edad)) errores.push("Edad no válida.");
  else if (edad < 0 || edad > 120) errores.push("Edad: debe estar entre 0 y 120.");

  // Condiciones
  if (!condiciones) errores.push("Acepta las condiciones.");

  // Mostrar errores o OK (un solo bloque)
  if (errores.length > 0) {
    mensajes.className = "mensajes err";
    mensajes.innerHTML = errores.join("<br>");
  } else {
    mensajes.className = "mensajes ok";
    mensajes.textContent = "Todo correcto.";
    // form.submit(); // si en algún momento lo necesitaras
  }
});
