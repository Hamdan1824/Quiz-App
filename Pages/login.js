function loginHandler() {
  let userEmail = document.getElementById("email").value;
  let userPassword = document.getElementById("password").value;

  let userGetData = JSON.parse(localStorage.getItem("user")) || [];

  if (!userEmail || !userPassword) {
    Swal.fire({
      icon: "warning",
      title: "Oops...",
      text: "All Fields Are Required",
    });
    return;
  }

  let userFind = userGetData.find(
    (value) => value.userEmail == userEmail && value.userPass == userPassword
  );

  if (userFind) {
    setTimeout(() => {
      Swal.fire(
        {
          position: "center",
          icon: "success",
          title: "Signup Successful Click OK And Go To Login Page",
        }).then(() => {
        window.location.href = "../Quiz App/quiz.html";
      });
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Invalid Credentials",
      text: "Email or Password is incorrect",
    })
  }
}
