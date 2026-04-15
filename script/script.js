// Get users from localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users to localStorage
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Email validation
function isValidEmail(email) {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
  return emailPattern.test(email);
}

// ------------------ SIGNUP ------------------
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const signupMessage = document.getElementById("signupMessage");

    signupMessage.textContent = "";
    signupMessage.className = "message error";

    if (!fullName || !email || !password || !confirmPassword) {
      signupMessage.textContent = "All fields are required.";
      return;
    }

    if (!isValidEmail(email)) {
      signupMessage.textContent = "Please enter a valid email address.";
      return;
    }

    if (password.length < 6) {
      signupMessage.textContent = "Password must be at least 6 characters.";
      return;
    }

    if (password !== confirmPassword) {
      signupMessage.textContent = "Password and Confirm Password do not match.";
      return;
    }

    const users = getUsers();
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      signupMessage.textContent = "Email already registered.";
      return;
    }

    const newUser = {
      name: fullName,
      email: email,
      password: password
    };

    users.push(newUser);
    saveUsers(users);

    signupMessage.textContent = "Signup successful! Redirecting to login...";
    signupMessage.className = "message success";

    signupForm.reset();

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  });
}

// ------------------ LOGIN ------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();
    const loginMessage = document.getElementById("loginMessage");

    loginMessage.textContent = "";
    loginMessage.className = "message error";

    if (!email || !password) {
      loginMessage.textContent = "All fields are required.";
      return;
    }

    const users = getUsers();

    if (users.length === 0) {
      loginMessage.textContent = "No user found. Please sign up first.";
      return;
    }

    const matchedUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (!matchedUser) {
      loginMessage.textContent = "Invalid email or password.";
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(matchedUser));

    loginMessage.textContent = "Login successful! Redirecting...";
    loginMessage.className = "message success";

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  });
}