const body =document.querySelector(".loginContainer")
body.innerHTML = ""



const user = JSON.parse(localStorage.getItem("currentUser"))
if(!user){
body.innerHTML = `
<div class="wrapper">

<div class="form-container">

<!-- Login -->
<div class="login">
<h1 style="color:rgb(221, 81, 38) ;">Login</h1>
<input type="email" class="form-control mb-3" placeholder="Email" id="logEmail">
<input type="password" class="form-control mb-3" placeholder="Password" id="logPassword">
<button class="btn w-100" style="background-color: rgb(221, 81, 38); color: white;" id="login">Login</button>
<small id="logError" style="color:red;"></small>

</div>

<!-- Register -->
<div class="register">
<h1 style="color:rgb(221, 81, 38) ;">Register</h1>
<input type="text" class="form-control mb-3" placeholder="Name" id="registerName">
<input type="email" class="form-control mb-3" placeholder="Email" id="registerEmail">
<input type="password" class="form-control mb-3" placeholder="Password" id="registerPassword">
<button class="btn w-100" style="background-color: rgb(221, 81, 38); color: white;" id="register">Register</button>
<small id="regError" style="color:red;"></small>

</div>

</div>

<!-- Overlay -->
<div class="overlay">

<div class="overlay-left d-none">
<h3>Welcome Back</h3>
<button class="btn btn-outline-light" id="loginBtn">Login</button>
</div>

<div class="overlay-right">
<h3>Create Account</h3>
<button class="btn btn-light" id="registerBtn">Register</button>
</div>

</div>

</div>

`
auth()

}













function auth(){



// register 

const regBtn = document.getElementById("register")

regBtn.onclick = ()=>{


    const name = document.getElementById("registerName").value.trim()
const email = document.getElementById("registerEmail").value.trim()
const pass = document.getElementById("registerPassword").value.trim()




//validate

if(name.length <3){
   document.getElementById("regError").innerText = "Invalid Name"
    return
}
const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/
if(!emailPattern.test(email)){
document.getElementById("regError").innerText = "Invalid Email"
return
}

const strongPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

if(!strongPass.test(pass)){
document.getElementById("regError").innerText =
"Password must be 8+ chars, include Uppercase, lowercase, number & symbol"
return
}

// if(pass.length <5){
//      document.getElementById("regError").innerText =
// "Password invalid"
// return

// }



   let users = JSON.parse(localStorage.getItem("users")) || []


let existEmail = users.find(x => x.email === email) ;
if(existEmail){
    document.getElementById("regError").innerText = "this Email is used"
    return
}

users.push({
name: name,
email: email,
password: pass
})

localStorage.setItem("users", JSON.stringify(users))
localStorage.setItem("currentUser", JSON.stringify({
    name : name,
    email :email ,
    password : pass

}))

window.location.href = 'index.html'


// alert("User Registered Successfully") 
}


// login 


const logBtn = document.getElementById("login")
logBtn.onclick = ()=>{



    const logEmail = document.getElementById("logEmail").value
const logPass = document.getElementById("logPassword").value
   
let users = JSON.parse(localStorage.getItem("users")) || []

let user = users.find(x => x.email === logEmail && x.password === logPass )

if(user){

localStorage.setItem("currentUser" , JSON.stringify(user))

// alert("User login Successfully") 

window.location.href = 'index.html'


}else{
document.getElementById("logError").innerText = "Invalid Email or Password"


}


}



}