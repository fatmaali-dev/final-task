const welcomeBtn = document.getElementById("welcome-btn");
const welcomeMsg = document.getElementById("welcome-msg");

welcomeBtn.addEventListener("click", () => {
  welcomeMsg.textContent = "أهلاً بك في صفحتي البحثية! أتمنى لك قراءة مفيدة.";
});
