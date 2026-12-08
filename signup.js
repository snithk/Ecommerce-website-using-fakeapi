function showError(input, message){
    input.classList.add("invalid")
    input.nextElementSibling.innerText = message
}

function clearError(input){
    input.classList.remove("invalid")
    input.nextElementSibling.innerText = ""
}

// Clear a field's error as soon as the user starts fixing it
for (let i of document.getElementsByTagName("input")){
    i.addEventListener("input", () => clearError(i))
}

function handleclick(){
   let a=document.getElementsByTagName("input")
    const obj={}
    let usernameRegex = /^(?=.{3,30}$)[a-zA-Z'-]+( [a-zA-Z'-]+)*$/;

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

   let valid = true

   for(let i of a){
        clearError(i)
        obj[i.name]=i.value
   }

   const username = document.getElementById("username")
   const email = document.getElementById("email")
   const password = document.getElementById("password")
   const confirm = document.getElementById("Confirm_Password")

   if (obj.username == "") {
       showError(username, "Name is required")
       valid = false
   } else if (!usernameRegex.test(obj.username)) {
       showError(username, "Name must be 3-30 characters and contain only letters, spaces, hyphens, or apostrophes")
       valid = false
   }

   if (obj.email == "") {
       showError(email, "Email is required")
       valid = false
   } else if (!emailRegex.test(obj.email)) {
       showError(email, "Enter a valid email address")
       valid = false
   }

   if (obj.password == "") {
       showError(password, "Password is required")
       valid = false
   } else if (!passwordRegex.test(obj.password)) {
       showError(password, "Password must have 8 characters, uppercase, lowercase, number, and special character")
       valid = false
   }

   if (obj.conform_password == "") {
       showError(confirm, "Please confirm your password")
       valid = false
   } else if (obj.password !== obj.conform_password) {
       showError(confirm, "Passwords do not match")
       valid = false
   }

   if (!valid) return

    let user_data = JSON.parse(localStorage.getItem("users")) || []

    const filterdata = user_data.find(cv => cv.email == obj.email)

    if (filterdata){
        showError(email, "An account with this email already exists")
        return
    }

    user_data.push(obj)
    localStorage.setItem("users", JSON.stringify(user_data));

    window.location.assign("./login.html")
}
