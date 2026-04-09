// Función para mostrar la ventana modal de un bowl
function mostrarBowl(nombre, descripcion, precio, imagen, subimagen, nutricion){

  // Cambia el contenido del modal con los datos del bowl seleccionado
  document.getElementById("bowlNombre").innerText = nombre;         // Nombre del bowl
  document.getElementById("bowlDescripcion").innerText = descripcion; // Descripción del bowl
  document.getElementById("bowlPrecio").innerText = precio;         // Precio del bowl
  document.getElementById("bowlNutricion").innerText = nutricion;   // Información nutricional

  // Cambia las imágenes del modal
  document.getElementById("bowlImagen").src = imagen;   // Imagen principal
  document.getElementById("subImagen").src = subimagen;  // Imagen secundaria/logo

  // Muestra el modal
  document.getElementById("modalBowl").style.display = "flex";

  // Bloquea el scroll de la página mientras el modal esté abierto
  document.body.style.overflow = "hidden";
}

// Función para cerrar la ventana modal del bowl
function cerrarModal(){
  document.getElementById("modalBowl").style.display = "none";

  // Vuelve a permitir el scroll de la página
  document.body.style.overflow = "auto";
}

// Variables para manejar el formulario de reseñas y la lista de reseñas
const form = document.getElementById("formReseña");
const lista = document.getElementById("listaReseñas");

// Evento que se dispara al enviar el formulario de reseña
form.addEventListener("submit", async function(e) {
  e.preventDefault(); // Evita que la página se recargue al enviar el formulario

  try {
    // Obtiene los valores ingresados por el usuario
    const usuario = document.getElementById("usuario").value;
    const comentario = document.getElementById("comentario").value;
    const estrellas = document.getElementById("estrellas").value;

    // Guarda la reseña en Firebase Firestore
    await addDoc(collection(db, "reseñas"), {
      usuario,         // Nombre o Instagram del usuario
      comentario,      // Comentario de la reseña
      estrellas,       // Calificación en estrellas
      fecha: new Date() // Fecha de envío de la reseña
    });

    // Muestra el popup de agradecimiento
    document.getElementById("popupGracias").style.display = "flex";

    // Bloquea el scroll mientras el popup esté abierto
    document.body.style.overflow = "hidden";

    // Limpia el formulario para que el usuario pueda enviar otra reseña
    form.reset();

    // Actualiza la lista de reseñas mostrando la nueva
    cargarReseñas();

  } catch (error) {
    // Si ocurre un error (por ejemplo, problema con Firebase), se muestra en consola y alerta al usuario
    console.error(error);
    alert("Error al enviar reseña ❌");
  }
});

// Función para cargar y mostrar todas las reseñas desde Firebase
async function cargarReseñas() {
  lista.innerHTML = ""; // Limpia la lista antes de mostrarla

  // Obtiene todas las reseñas de la colección "reseñas"
  const querySnapshot = await getDocs(collection(db, "reseñas"));

  // Recorre cada reseña obtenida
  querySnapshot.forEach((doc) => {
    const data = doc.data(); // Obtiene los datos de cada documento

    // Crea un contenedor para la reseña
    const reseña = document.createElement("div");
    reseña.classList.add("reseña");

    // Agrega el contenido de la reseña: usuario, estrellas y comentario
    reseña.innerHTML = `
      <p><strong>${data.usuario}</strong></p>
      <p>${"⭐".repeat(data.estrellas)}</p>
      <p>${data.comentario}</p>
    `;

    // Agrega la reseña a la lista en el HTML
    lista.appendChild(reseña);
  });
}

// Llama a la función al cargar la página para mostrar todas las reseñas existentes
cargarReseñas();

// Función para cerrar el popup de "Gracias por tu reseña"
function cerrarPopup() {
  document.getElementById("popupGracias").style.display = "none";

  // Vuelve a permitir el scroll de la página
  document.body.style.overflow = "auto";
}