
      
              // Company to check access rules

        alert("Welcome to the Employee Access System!");

    //  user input

let role = prompt("Enter your role (Admin, Manager, Employee, Intern):");  
let experience = (prompt("Enter your years of experience:"));
let department = prompt("Enter your department (IT, HR, Other):");

    // all text normal size inputs

role = role.trim().toLowerCase();
department = department.trim().toLowerCase();

let permission = false; // default = Access Denied /  no permission

    // permissions  true/false

if (role === "admin") {
    permission = true;
} else if (role === "manager" && experience >= 2) {
    permission = true;
} else if (role === "employee" && experience > 3 && (department === "it" || department === "hr")) {
    permission = true;
} else if (role === "intern") {
    permission = false;
} else {
    permission = false;
}

    // Final access granted/denied

if (permission) {
    console.log("Access Granted");
    alert("Access Granted ✅");
} else {
    console.log("Access Denied");
    alert("Access Denied ❌");
}
