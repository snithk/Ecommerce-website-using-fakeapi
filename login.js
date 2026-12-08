function showError(input, message) {
    input.classList.add("invalid")
    input.nextElementSibling.innerText = message
}

function clearError(input) {
    input.classList.remove("invalid", "no-message")
    input.nextElementSibling.innerText = ""
}

const emailInput = document.getElementById("username")
const passwordInput = document.getElementById("password")

// Clear a field's error as soon as the user starts fixing it
emailInput.addEventListener("input", () => clearError(emailInput))
passwordInput.addEventListener("input", () => clearError(passwordInput))

function login1() {
    const email = emailInput.value.trim()
    const password = passwordInput.value

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/

    clearError(emailInput)
    clearError(passwordInput)

    let valid = true

    if (!email) {
        showError(emailInput, "Email is required")
        valid = false
    } else if (!emailRegex.test(email)) {
        showError(emailInput, "Enter a valid email address")
        valid = false
    }

    if (!password) {
        showError(passwordInput, "Password is required")
        valid = false
    } else if (!passwordRegex.test(password)) {
        showError(passwordInput, "Password must have 8 characters, uppercase, lowercase, number, and special character")
        valid = false
    }

    if (!valid) return

    const data = JSON.parse(localStorage.getItem("users")) || []
    const user = data.find((account) => account.email === email && account.password === password)

    if (user) {
        window.location.assign("./index.html")
    } else {
        emailInput.classList.add("invalid", "no-message")
        showError(passwordInput, "Incorrect email or password")
    }
}
