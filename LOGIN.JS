////////////////////////////////////////////////////////
// GLOBAL AUTH CHECK
////////////////////////////////////////////////////////

(function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const currentPage = window.location.pathname.split("/").pop();

  // Jika di halaman login
  if (currentPage === "login_admin.html") {
    if (isLoggedIn === "true") {
      window.location.href = "admin.html";
    }
  }
  // Jika di halaman dashboard
  else if (currentPage === "admin.html") {
    if (isLoggedIn !== "true") {
      window.location.href = "login_admin.html";
    }
  }
})();
////////////////////////////////////////////////////////
// LOGIN FUNCTION
////////////////////////////////////////////////////////

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const validEmail = email === "hloc.bdg@gmail.com";
  const validPassword = password === "dago46983";

  if (validEmail && validPassword) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", email);

    window.location.href = "admin.html";
  } else {
    alert("Email atau password salah");
  }
}

////////////////////////////////////////////////////////
// LOGOUT FUNCTION
////////////////////////////////////////////////////////

function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");

  window.location.href = "login_admin.html";
}
