{
  /* ===== SUPABASE ===== */
  const supabaseUrl = "https://tgnjrlhdrgtchjeczkwp.supabase.co";
  const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnbmpybGhkcmd0Y2hqZWN6a3dwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY2MDkxNjcsImV4cCI6MjA5MjE4NTE2N30.Gs7MU7YkdkdhGw6gT-tRFrS9YOCIEYgCQCngHfgABoA";

  const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

  /* ===== POPUP ELEMENTS ===== */
  const popup = document.getElementById("pop");
  const openLoginBtn = document.getElementById("openLogin");
  const closeLoginBtn = document.querySelector(".close");

  /* ===== LOGIN ELEMENTS ===== */
  const loginBtn = document.getElementById("loginBtn");
  const loginEmailInput = document.getElementById("loginEmail");
  const loginPasswordInput = document.getElementById("loginPassword");
  const formMsg = document.getElementById("formMsg");

  function showFormMessage(message, type) {
    if (!formMsg) return;

    formMsg.textContent = message;
    formMsg.style.display = "block";

    if (type === "success") {
      formMsg.style.background = "#e8f5e9";
      formMsg.style.color = "#1b5e20";
      formMsg.style.border = "1px solid #a5d6a7";
    } else {
      formMsg.style.background = "#fdecea";
      formMsg.style.color = "#b71c1c";
      formMsg.style.border = "1px solid #f5c2c7";
    }
  }

  function hideFormMessage() {
    if (!formMsg) return;
    formMsg.style.display = "none";
    formMsg.textContent = "";
  }

  function openPopup() {
    hideFormMessage();

    if (popup) {
      popup.style.display = "flex";
    }
  }

  function closePopup() {
    if (popup) {
      popup.style.display = "none";
    }
  }

  /* ===== OPEN POPUP FROM NAV ===== */
  if (openLoginBtn) {
    openLoginBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openPopup();
    });
  }

  /* ===== OPEN POPUP FROM SIGNUP LINK ===== */
  const signupLoginOpen = document.getElementById("signupLoginOpen");

  if (signupLoginOpen) {
    signupLoginOpen.addEventListener("click", function (e) {
      e.preventDefault();
      openPopup();
    });
  }

  /* ===== CLOSE POPUP ===== */
  if (closeLoginBtn) {
    closeLoginBtn.addEventListener("click", closePopup);
  }

  window.addEventListener("click", function (e) {
    if (e.target === popup) {
      closePopup();
    }
  });

  /* ===== LOGIN ===== */
  if (loginBtn) {
    loginBtn.addEventListener("click", async function () {
      const email = loginEmailInput ? loginEmailInput.value.trim() : "";
      const password = loginPasswordInput ? loginPasswordInput.value.trim() : "";

      hideFormMessage();

      if (!email || !password) {
        showFormMessage("Please fill in all fields.", "error");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        showFormMessage("Please enter a valid email.", "error");
        return;
      }

      loginBtn.disabled = true;
      loginBtn.textContent = "Logging in...";

      try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
          email: email,
          password: password
        });

        if (error) {
          showFormMessage(
            "Email or password is incorrect. If you do not have an account, please sign up first.",
            "error"
          );
          return;
        }

        const user = data.user;

        const fullName = user?.user_metadata?.full_name || "";
        const username =
          user?.user_metadata?.username ||
          fullName ||
          "User";

        localStorage.setItem("wcLoggedIn", "true");
        localStorage.setItem("wcUserEmail", user?.email || email);
        localStorage.setItem("wcFullName", fullName);
        localStorage.setItem("wcUserName", username);
        localStorage.setItem("wcUsername", username);

        showFormMessage("Login successful.", "success");

        setTimeout(() => {
          closePopup();
          window.location.href = "hero1.html";
        }, 900);

      } catch (err) {
        console.error("Login error:", err);
        showFormMessage("Something went wrong. Please try again.", "error");
      } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = "Login";
      }
    });
  }
}