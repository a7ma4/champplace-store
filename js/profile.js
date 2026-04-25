const profile =document.getElementById("profile")
const logOut = document.getElementById("logOut")


const user = JSON.parse(localStorage.getItem("currentUser"))

if(user){

let name = user.name ;
profile.innerText = name

profile.onclick = ()=>
{
    return false
}

logOut.style.display = "block";

logOut.onclick = ()=>{

      localStorage.removeItem("currentUser")  
   
        setTimeout(() => {
    window.location.href = "login.html";
  }, 300);

}

}else{
    logOut.style.display = "none";
}




