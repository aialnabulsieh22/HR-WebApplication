async function handleLogin() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (email === "" || password === "") {
      Swal.fire({
          title: "warning!",
          text: "Please fill in all fields",
          icon: "info"
      });
    return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
            Swal.fire({
                title: "Email format",
                text: "Enter a valid format",
                icon: "warning"
            });
        return ;
    }
      
    
    
    try { 
        const response = await fetch("https://localhost:7096/api/Auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });
    

        const result = await response.text();
        if (response.ok) {
            // alert("Successfuly logged in "); 
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "../pages/Employee.html";
        }
        else {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Invalid email or password"
                });
        return;
        } 
    }
    
     catch (error) {
            console.error("Error during login:", error);
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "An error occurred during login. Please try again later."
            });
        }
    
}

function openDialog() {
    document.getElementById("signupDialog").style.display = "flex";
}

function closeDialog() {
    document.getElementById("signupDialog").style.display = "none";
}
async function handleSignUp() {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (name === "" || email === "" || password === "") {
       Swal.fire({
           title: "warning!",
           text: "Please fill in all fields",
           icon: "info"
       });
        return;
       }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
      Swal.fire({
          title: "Email format",
          text: "Enter a valid format",
          icon: "error"
      });
        return false;
    }

    if (password.length < 6) {
         Swal.fire({
             title: "Password",
             text: "Password should be more than 6 characters",
             icon: "error"
         });
        return false;
    }

    

    const response = await fetch("https://localhost:7096/api/Auth/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })
    });

        const result = await response.text();
        alert(result);

        if (response.ok) {
        return(closeDialog());
        }
} 
