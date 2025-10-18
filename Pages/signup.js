function signupHandler() {

  let userName = document.getElementById("username");
  let userEmail = document.getElementById("email");
  let userPass = document.getElementById("password");
  let userConPass = document.getElementById("conpassword");

  let userData = JSON.parse(localStorage.getItem("user")) || [];

  let userEmailExist = userData.find(
    (value) => value.userEmail == userEmail.value
  );
  if (userEmailExist) {
    Swal.fire({
      position:"center",
      icon: "error",
      title: "Oops...",
      text: "User Email Exist Click OK And Go To Login Page",
    }).then (() =>{
        window.location.href = "./login.html";
    })
    return;
}
if (!userName.value || !userEmail.value || !userPass.value || !userConPass.value) {
  Swal.fire({
    icon: "warning",
    title: "Oops...",
    text: "All Fields Are Required",
  });
  return;
}
if (userPass.value.length < 6) {
  Swal.fire({
    icon: "warning",
    title: "Oops...",
    text: "Please Enter a Strong Password (min 6 characters)",
  });
  return;
}
if (userConPass.value != userPass.value) {
  Swal.fire({
    icon: "warning",
    title: "Oops...",
    text: "Password and Confirm Password Are Not Matched",
  });
  return;
}

let myUser = {
  userName: userName.value,
  userEmail: userEmail.value,
  userPass: userPass.value,
};
userData.push(myUser);

localStorage.setItem("user", JSON.stringify(userData));
setTimeout(() => {
  Swal.fire({
  position: "center",
  icon: "success",
  title: "Signup Successful Click OK And Go To Login Page",
},1000).then(() =>{
    window.location.href = "./login.html"
})
});

}
