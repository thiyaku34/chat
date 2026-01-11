const socket = io();

function send() {
  let msg = document.getElementById("msg").value;
  socket.emit("message", msg);

  document.getElementById("chat").innerHTML +=
    "<p><b>You:</b> " + msg + "</p>";

  document.getElementById("msg").value = "";
}

socket.on("message", (msg) => {
  document.getElementById("chat").innerHTML +=
    "<p><b>Friend:</b> " + msg + "</p>";
});
