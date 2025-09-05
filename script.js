"use strict";

// referencio elementos del DOM
const getEl = (id) => document.getElementById(id);
const btmMsgExito = getEl("btnMsgExito");
const btmMsgError = getEl("btnMsgError");
const btmMsgConfirmacion = getEl("btnMsgConfirmacion");

// Alerta general para pruebas
const alerta = () => {
  alert("En construccion");
};

// Sweet Alert Exito
const sweetAlertExito = (message, fontSize) => {
  Swal.fire({
    position: "center",
    width: "200px",
    heightAuto: false,
    showConfirmButton: false,
    background: "#AEB6BC",
    icon: "success",
    iconColor: "green",
    color: "green",
    timer: 1300,
    html: `<div style="font-size: ${fontSize}; text-align: center;">${message}</div>`, // Personaliza el tamaño del mensaje
  });
};

// Sweet Alert Error
const sweetAlertError = (message, fontSize) => {
  Swal.fire({
    position: "center",
    width: "200px",
    heightAuto: false,
    showConfirmButton: false,
    background: "#E6BA8A",
    icon: "error",
    iconColor: "red",
    color: "red",
    timer: 1300,
    html: `<div style="font-size: ${fontSize}; text-align: center;">${message}</div>`,
  });
};

// Sweet Alert de confirmacion
const sweetAlertConfirmacion = (mensaje, tamanoTitulo, callback) => {
  Swal.fire({
    title: mensaje,
    position: "center",
    icon: "warning",
    iconColor: "#30566c",
    background: "#F9F9F9",
    width: "300px",
    heightAuto: false,
    showCancelButton: true,
    confirmButtonColor: "#30566c",
    cancelButtonColor: "#d33",
    confirmButtonText: "Aceptar",
    cancelButtonText: "Cancelar",
    didOpen: () => {
      // Modificar el estilo del título directamente
      const title = document.querySelector(".swal2-title");
      if (title) {
        title.style.fontSize = tamanoTitulo; // Ajustar el tamaño del título
      }
    },
  }).then((result) => {
    if (result.isConfirmed) {
      callback(true);
    } else {
      callback(false);
    }
  });
};

// PROGRAMA PRINCIPAL
// Acciones al presionar boton mensaje exito
btmMsgExito.addEventListener("click", () => {
  sweetAlertExito("Envio exitoso!", "1.1em");
});

// Acciones al presionar boton mensaje error
btmMsgError.addEventListener("click", () => {
  sweetAlertError("Faltan datos", "1.1em");
});

// Acciones al presionar boton mensaje de confirmacion
btmMsgConfirmacion.addEventListener("click", () => {
  sweetAlertConfirmacion("¿Estas seguro de continuar?", "1.1em", (confirmado) => {
    if (confirmado) {
      alert("Acción confirmada");
    } else {
      alert("Acción cancelada");
    }
  });
});