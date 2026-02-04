setInterval(() => {
  const datetimeEl = document.getElementById("datetime");
  if(datetimeEl) {
    datetimeEl.innerText = new Date().toLocaleString();
  }
}, 1000);

document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("loginForm");
  
  form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    alert("✅ Login Successful!");
  });
});

document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("signupForm");

  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const password = form.password.value;
    const confirmPassword = form.confirm_password.value;

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    alert("✅ Signup Successful!");
  });
});