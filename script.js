document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const inputs = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
    age: document.getElementById("age"),
  };
  const formMessage = document.getElementById("formMessage");

  // Regex Patterns
  const patterns = {
    // At least two words
    fullName: /^[a-zA-Z]+(?:\s[a-zA-Z]+)+$/,
    // Standard email regex
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    // Min 8 chars, 1 upper, 1 number, 1 special char
    password: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  };

  // Validation Functions
  const validators = {
    fullName: (value) => {
      if (!value.trim()) return "Field cannot be empty.";
      if (!patterns.fullName.test(value.trim()))
        return "Please enter at least two words (e.g. First Last).";
      return null; // Valid
    },
    email: (value) => {
      if (!patterns.email.test(value))
        return "Please enter a valid email address.";
      return null;
    },
    password: (value) => {
      if (!patterns.password.test(value))
        return "Password must be 8+ chars, with 1 uppercase, 1 number, and 1 special char.";
      return null;
    },
    confirmPassword: (value) => {
      if (value !== inputs.password.value) return "Passwords do not match.";
      return null;
    },
    age: (value) => {
      const ageNum = parseInt(value, 10);
      if (isNaN(ageNum) || ageNum < 18) return "You must be 18 years or older.";
      return null;
    },
  };

  // Real-time Validation Handler
  const handleInput = (e) => {
    const field = e.target;
    const name = field.name;
    validateField(name, field.value);

    // Special case: if password changes, re-validate confirm password if it has a value
    if (name === "password" && inputs.confirmPassword.value) {
      validateField("confirmPassword", inputs.confirmPassword.value);
    }
  };

  // Generic Field Validation
  const validateField = (name, value) => {
    const errorMsg = validators[name](value);
    const field = inputs[name];
    const errorSpan = document.getElementById(`${name}Error`);
    const group = field.parentElement;

    if (errorMsg) {
      // Invalid
      field.classList.remove("valid");
      field.classList.add("invalid");
      group.classList.add("error");
      errorSpan.textContent = errorMsg;
      return false;
    } else {
      // Valid
      field.classList.remove("invalid");
      field.classList.add("valid");
      group.classList.remove("error");
      errorSpan.textContent = "";
      // Don't show success check immediately for empty optional fields if we had any (all are required here)
      return true;
    }
  };

  // Attach Input Listeners
  Object.values(inputs).forEach((input) => {
    input.addEventListener("input", handleInput);
    input.addEventListener("blur", handleInput); // Also validate on blur
  });

  // Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    let isValid = true;
    const errorMessages = [];

    Object.keys(inputs).forEach((name) => {
      const fieldValid = validateField(name, inputs[name].value);
      if (!fieldValid) {
        isValid = false;
        errorMessages.push(document.getElementById(`${name}Error`).textContent);
      }
    });

    if (isValid) {
      // Success
      formMessage.className = "form-feedback success";
      formMessage.textContent = "Registration successful! Welcome aboard.";
      formMessage.scrollIntoView({ behavior: "smooth" });

    } else {
      // Error Feedback
      formMessage.className = "form-feedback error-summary";
      formMessage.textContent =
        "Please fill every field above before submitting.";

      // Shake effect for first invalid input
      const firstInvalid = document.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
    }
  });
});
