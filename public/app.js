const socket = new WebSocket('ws://localhost:3000');

let username = "";

// Recibir mensajes
socket.onmessage = (event) => {

    const messages =
    document.getElementById('messages');

    const div =
    document.createElement('div');

    div.textContent =
    event.data;

    messages.appendChild(div);

    // Desplazar automáticamente hacia abajo
    messages.scrollTop =
    messages.scrollHeight;
};

// Iniciar sesión
function login(){

    const input =
    document.getElementById("username");

    username =
    input.value.trim();

    // Si no escribe nombre,
    // generar uno automáticamente
    if(username === ""){

        username =
        "Usuario_" +
        Math.floor(Math.random() * 1000);
    }

    alert(
        "Conectado como: " +
        username
    );

    // Ocultar login
    document.getElementById("login")
    .style.display = "none";
}

// Enviar mensaje
function sendMessage(){

    // Verificar que inició sesión
    if(username === ""){

        alert(
        "Primero debe iniciar sesión"
        );

        return;
    }

    const input =
    document.getElementById('message');

    const message =
    input.value.trim();

    // No permitir mensajes vacíos
    if(message === ''){

        alert(
        'No puede enviar mensajes vacíos'
        );

        return;
    }

    socket.send(
        username + ": " + message
    );

    input.value = '';
}