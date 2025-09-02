document.addEventListener("DOMContentLoaded", () => {
  const loginLi = document.getElementById("loginLi");
  const loggedInUser = sessionStorage.getItem("authUser"); // sessionStorage

  function showLoginButton() {
    loginLi.innerHTML = `
      <a href="/HTML/login.html" class="nav-link">
        <img src="/Images/icons8-login-50.png" alt="Login Icon" class="nav-icon" />
        Log in
      </a>
    `;
  }

  if (loggedInUser && loginLi) {
    loginLi.innerHTML = `
      <span id="usernameDisplay" style="color:black; font-weight:600; margin-right:10px;">
        ${loggedInUser}
      </span>
      <button id="logoutBtn" style="padding:3px 8px; cursor:pointer;">Logout</button>
    `;

    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("authUser"); // Clear session
      showLoginButton();                     // Restore login button
    });
  }
});



