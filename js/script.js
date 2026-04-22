document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("feedback");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let msg = "";
            
            const nombre = document.getElementById("nombre").value;
            const email = document.getElementById("email").value;
            const mensaje = document.getElementById("mensaje").value;
            const select = document.getElementById("producto").value;
            const terminos = document.getElementById("terminos").checked;

            // Validaciones
            if (nombre.length < 3) msg += "Nombre muy corto (min 3).<br>";
            if (!email.includes("@")) msg += "Email no válido.<br>";
            if (mensaje.length < 20) msg += "Mensaje debe tener 20 caracteres.<br>";
            if (select === "") msg += "Seleccione un producto.<br>";
            if (!terminos) msg += "Acepte los términos.<br>";

            if (msg === "") {
                feedback.className = "alert alert-success mt-3";
                feedback.innerHTML = "¡Mensaje enviado con éxito!";
                form.reset();
            } else {
                feedback.className = "alert alert-danger mt-3";
                feedback.innerHTML = msg;
            }
        });
    }
});