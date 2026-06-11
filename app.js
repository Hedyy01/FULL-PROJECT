

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    
    if (!form) {
        return;
    }

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.querySelector('input[type="text"]').value.trim();
        const password = document.querySelector('input[type="password"]').value.trim();
        const role = document.querySelector("select").value;

      
        if (
            username === "admin" &&
            password === "admin123" &&
            role === "Admin"
        ) {
            alert("Welcome Admin!");
            window.location.href = "admin.html";
            return;
        }

        
        if (
            username === "manager" &&
            password === "manager123" &&
            role === "Manager"
        ) {
            alert("Welcome Manager!");
            window.location.href = "manager.html";
            return;
        }

        
        if (
            username === "staff" &&
            password === "staff123" &&
            role === "Staff"
        ) {
            alert("Welcome Staff!");
            window.location.href = "staff.html";
            return;
        }

        alert("Invalid username, password, or role.");
    });

});