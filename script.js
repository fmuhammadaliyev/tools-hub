function generatePassword() {
  let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let pass = "";
  for (let i = 0; i < 12; i++) {
    pass += chars[Math.floor(Math.random() * chars.length)];
  }
  document.getElementById("password").value = pass;
}

function copyText(id) {
  let text = document.getElementById(id);
  text.select();
  document.execCommand("copy");
  alert("Copied!");
}

function generateGradient() {
  let c1 = document.getElementById("color1").value;
  let c2 = document.getElementById("color2").value;

  let gradient = `linear-gradient(45deg,${c1},${c2})`;

  document.getElementById("gradientBox").style.background = gradient;
  document.getElementById("gradientCode").innerText = gradient;
}

function generateUUID() {
  let uuid = crypto.randomUUID();
  document.getElementById("uuid").value = uuid;
}

function encode() {
  let text = document.getElementById("baseInput").value;
  document.getElementById("baseOutput").value = btoa(text);
}

function decode() {
  let text = document.getElementById("baseInput").value;
  document.getElementById("baseOutput").value = atob(text);
}

function toggleMode() {
  document.body.classList.toggle("light");
}
