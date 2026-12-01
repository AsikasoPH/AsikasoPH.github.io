
var USERS_KEY = "asikaso_users";
var CURRENT_KEY = "asikaso_current_user";

var DEMO_EMAIL = "jofrancis@asikaso.ph";
var DEMO_PASSWORD = "jogwapo";

function getUsers() {
  var saved = localStorage.getItem(USERS_KEY);   // text if no account
  if (saved === null) {
    return [];                                   // no accounts yet on empty list
  }
  return JSON.parse(saved);                      // turn the saved text back into a list
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));   // turn the list into text and save it
}

function findUser(email) {
  var users = getUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      return users[i];
    }
  }
  return null;
}

function getCurrentUser() {
  return localStorage.getItem(CURRENT_KEY);
}

function createDemoAccount() {
  if (findUser(DEMO_EMAIL) === null) {
    var users = getUsers();
    users.push({ email: DEMO_EMAIL, password: DEMO_PASSWORD });   // add to the end of the list
    saveUsers(users);
  }
}


function showMessage(text, type) {
  var box = document.getElementById("message");
  if (box) {
    box.textContent = text;
    box.className = "message " + type;
  }
}

function updateMenu() {
  var loggedIn = getCurrentUser() !== null;
  document.getElementById("nav-login").hidden = loggedIn;     // hide Login when logged in
  document.getElementById("nav-logout").hidden = !loggedIn;   // show Logout only when logged in
}

document.getElementById("logout-btn").addEventListener("click", function () {
  localStorage.removeItem(CURRENT_KEY);     // forget who was logged in
  window.location.href = "index.html";      // go back to the home page
});

var showPasswordBox = document.getElementById("show-password");   // the checkbox
if (showPasswordBox) {
  showPasswordBox.addEventListener("change", function () {
    var newType = "password";
    if (showPasswordBox.checked) {
      newType = "text";
    }
    document.getElementById("password").type = newType;
    var confirmInput = document.getElementById("confirm");        // only exists on the sign up page
    if (confirmInput) {
      confirmInput.type = newType;
    }
  });
}

var signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading when the form is sent

    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;

    if (password.length < 6) {
      showMessage("The password must have at least 6 characters.", "error");
      return;
    }
    if (password !== confirm) {
      showMessage("The two passwords do not match.", "error");
      return;
    }
    if (findUser(email) !== null) {
      showMessage("An account with this email already exists. Try logging in.", "error");
      return;
    }

    var users = getUsers();
    users.push({ email: email, password: password });
    saveUsers(users);
    localStorage.setItem(CURRENT_KEY, email);
    window.location.href = "checklist.html";    // go to My Checklist
  });
}

var loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value;

    var user = findUser(email);                 // the saved account, or null
    if (user === null || user.password !== password) {
      showMessage("Wrong email or password.", "error");
      return;
    }

    localStorage.setItem(CURRENT_KEY, email);   // remember who is logged in
    window.location.href = "checklist.html";
  });
}

createDemoAccount();
updateMenu();
