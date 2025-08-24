// function createAccount() {
//     var name = document.getElementById('name')
//     var email = document.getElementById('email')
//     var password = document.getElementById('password')

//     localStorage.setItem('Full Name ' , name.value)
//     localStorage.setItem('Email ' , email.value)
//     localStorage.setItem('Password ' , password.value)

//   }
  
//   // window.location.href = "login.html";



// function openBtn() {

//   document.getElementById("loginBtn") 
  
//   var loginName = document.getElementById('loginName')
//   var loginEmail = document.getElementById('loginEmail')
//   var loginPassword = document.getElementById('loginPassword')
  
//   if (loginEmail.value == localStorage.getItem('email') && loginPassword.value == localStorage.getItem('password')) {
//     Swal.fire({
//       title: "Login Success",
//       text: "You can go to Dashboard",
//       icon: "success"
//     });
//   }else{
//     Swal.fire({
//       title: "Login failed",
//       text: "You can go to Signup",
//       icon: "success"
      
//     })
//   }

//   window.location.href = "login.html"; 
  
// }

document.getElementById("loginBtn").addEventListener("click", function () {
  // Redirect to the login page
  window.location.href = "login.html"; // Adjust path if the login page is in a different directory
});


function purchaseBtn() {
  var butto = document.getElementById('butto')

     window.location.href = "purchase.html"; 

}









