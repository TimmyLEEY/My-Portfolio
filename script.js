function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

function openModal() {
  const modal = document.getElementById("contactModal");
  modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("contactModal");
  modal.style.display = "none";
}

// Close when clicking outside
window.onclick = function(e) {
  const modal = document.getElementById("contactModal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
}

// Copy email
function copyEmail() {
  const text = document.getElementById("emailText").innerText;
  navigator.clipboard.writeText(text);
  alert("Email copied!");
}
