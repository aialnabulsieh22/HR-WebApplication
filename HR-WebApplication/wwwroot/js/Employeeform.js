document.addEventListener("DOMContentLoaded", function() {
    loadEmployees();
    });

    let editingId = null;
    function logout() {
       Swal.fire({
           title: "logged out!",
           icon: "success",
           draggable: true
       });
        localStorage.removeItem("isLoggedIn");
        window.location.href = "../index.html";
    }
    
    async function loadEmployees() {
        const response = await fetch("https://localhost:7096/api/CreatedEmployee");
        const data = await response.json();
        const tbody = document.getElementById("employeeTableBody"); 
        tbody.innerHTML = "";
        data.forEach(employee => {
            const row =`
           <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.phoneNumber || ""}</td>
                 <td>${employee.jobTitle || ""}</td>
                <td>${employee.department }</td>
                <td>${employee.status || ""}</td>
                <td>${new Date(employee.createdDate).toLocaleDateString()}</td>
                <td class="action-buttons">
                <button type="button" class="action-btn edit-btn" onclick="editEmployee(${employee.id})">Edit</button>
                <button type="button" class="action-btn delete-btn" onclick="deleteEmployee(${employee.id})">Delete</button>
                </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    }
    
  document.getElementById("createBtn").addEventListener("click", async function() {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const jobTitle = document.getElementById("jobTitle").value.trim();
     const department = document.getElementById("department").value;
      const phoneNumber = document.getElementById("phoneNumber").value;
      const status = document.getElementById("status").value;
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      const phonePattern = /^07[789]\d{7}$/;
  
  if (name === "" ) {
       Swal.fire({
           title: "warning!",
           text: "Name is required",
           icon: "info"
       });
      return;
  }
  if (email === "") {
             Swal.fire({
           title: "warning!",
           text: "Email is required",
           icon: "info"
       });
        return;
    } 
  if (!email.match(emailPattern)) {
        Swal.fire({
                title: "Email format",
                text: "Enter a valid format",
                icon: "warning"
            });
      return;
  } 
  
      if (department === "") {  
             Swal.fire({
           title: "warning!",
           text: "Department is required",
           icon: "info"
       });
        return;
    }
    if (phoneNumber && !phoneNumber.match(phonePattern)) {
           Swal.fire({
                title: "PhoneNumber",
                text: "Enter a valid format",
                icon: "warning"
            });
        return;
    }
    try {
        const response = await fetch("https://localhost:7096/api/CreatedEmployee", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                phoneNumber: phoneNumber,
                jobTitle: jobTitle,
                department: department,
                status: status
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            document.getElementById("employeeForm").reset();
            loadEmployees();
        } else {    
            const result = await response.text();
            alert("Error: " + result);
        } 
    }
      catch (error) {
        console.error("Error creating employee:", error);
             Swal.fire({
                 title: "error!",
                 text: "An error occurred while creating the employee. Please try again later.",
                 icon: "error"
             }); 
    }
    });
   
    function resetForm() {
        document.getElementById("employeeForm").reset();
         document.getElementById("otherDepartment").style.display = "none";
        editingId = null;
        document.getElementById("createBtn").style.display = "inline-block";
        document.getElementById("updateBtn").style.display = "none";
       
    }
    document.getElementById("resetBtn").addEventListener("click", resetForm);
    async function deleteEmployee(id) {
      const result=await Swal.fire({
       title: "Are you sure ?",
       icon: "question",
       iconHtml: "?",
       confirmButtonText: "yes",
       cancelButtonText: "no",
      showCancelButton: true,
      showCloseButton: true
    });
        
     if (!result.isConfirmed) return;
            
         try { 
      const response = await fetch(`https://localhost:7096/api/CreatedEmployee/${id}`, {
          method: "DELETE"
      });
      if (!response.ok) {
        throw new Error("Delete failed");
    } else {
        Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Employee deleted successfully."
        });
    }
          loadEmployees();
         } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops!",
            text: "An error occurred while deleting the employee. Please try again later."
        });
    }
    }
    async function editEmployee(id) { 
        try { 
        const responseGet = await fetch(`https://localhost:7096/api/CreatedEmployee/${id}`);
        
        if (!responseGet.ok) { 
        Swal.fire({
            icon: "error",
            title: "Oops!",
            text: "Failed to fetch employee details. Please try again."
        });
        return;
    }
        const employee = await responseGet.json();

        document.getElementById("name").value = employee.name;
        document.getElementById("email").value = employee.email;
        document.getElementById("phoneNumber").value = employee.phoneNumber || "";
        document.getElementById("jobTitle").value = employee.jobTitle || "";
        document.getElementById("status").value = employee.status;
        document.getElementById("department").value = employee.department;
        
        editingId = employee.id;
        document.getElementById("createBtn").style.display = "none";
        document.getElementById("updateBtn").style.display = "inline-block";
    }
    catch (error) {
        console.error("Error fetching employee details:", error);
           Swal.fire({
               icon: "error",
               title: "Oops!",
               text: "An error occurred while fetching employee details. Please try again later."
           }); 
    }
}
   
            
document.getElementById("updateBtn").addEventListener("click", async function() {
    if (!editingId) return;
    const Name = document.getElementById("name").value.trim();
    const Email = document.getElementById("email").value.trim();
    const jobTitle = document.getElementById("jobTitle").value.trim();
    const PhoneNumber = document.getElementById("phoneNumber").value;
    const status = document.getElementById("status").value;
     const department = document.getElementById("department").value.trim();
    
    const response = await fetch(`https://localhost:7096/api/CreatedEmployee/${editingId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: editingId,
            name: Name,
            email: Email,
            phoneNumber: PhoneNumber,
            jobTitle: jobTitle,
            department: department,
            status: status
        })
    });
    if (response.ok) {
        Swal.fire({
            title: "Thank you!",
            text: "Employee updated successfully!",
            icon: "success"
        });          
            editingId = null;
            document.getElementById("updateBtn").style.display = "none";
            document.getElementById("createBtn").style.display = "inline-block";
            resetForm();
        loadEmployees();
    } else {
        Swal.fire({
            title: "Error!",
            text: "Failed to update employee. Please try again.",
            icon: "error"
        });   
    }
});
    
    
