// const wrapper = document.querySelector('.wrapper');
// const loginLink = document.querySelector('.login-link');
// const registerLink = document.querySelector('.register-link');
// const loginButton =document.getElementById("loginButton")
// const passId=document.getElementById("passId")
// const userId=document.getElementById("userId")
// const newUserNameInput = document.getElementById("userIdNew");
// const newEmailInput = document.getElementById("emailIdNew");
// const newPassInput = document.getElementById("passIdNew");
// const signUpButton = document.getElementById("signUpButton");

// registerLink.onclick = () => {
//     wrapper.classList.add('active');
// }  

// loginLink.onclick = () => {
//     wrapper.classList.remove('active');
// }


// signUpButton.addEventListener('click', (event) => {
//     event.preventDefault(); // Prevents the form from reloading the page

//     // Get input values
//     const newUserName = newUserNameInput.value;
//     const newEmail = newEmailInput.value;
//     const newPassword = newPassInput.value;

//     if (!newUserName || !newEmail || !newPassword) {
//     alert("⚠️ Please fill in all fields!");
//     return;
//   }

//     // Retrieve existing users or initialize an empty array
//     let users = JSON.parse(localStorage.getItem('users')) || [];

//     // Check if the username already exists
//     const userExists = users.some(user => user.userName === newUserName);

//     if (userExists) {
//         alert("Username already exists. Please choose a different one.");
//     } else {
//         // Create a new user object and add it to the array
//         const newUser = {
//             userName: newUserName,
//             email: newEmail,
//             password: newPassword
//         };
//         users.push(newUser);

//         // Save the updated array back to local storage
//         localStorage.setItem('users', JSON.stringify(users));

//         alert("Registration successful!");
//         // Clear the form after successful registration
//         newUserNameInput.value = '';
//         newEmailInput.value = '';
//         newPassInput.value = '';
//     }
// });

// loginButton.addEventListener('click', (event) => {
//     event.preventDefault(); // Prevents the form from reloading the page

//     const userName = userId.value;
//     const password = passId.value;

//     if (!userName || !password) {
//     alert("⚠️ Please fill in all fields!");
//     return;
//   }

//     // Get the users data from local storage
//     const users = JSON.parse(localStorage.getItem('users')) || [];

//     // Find the user in the array
//     const foundUser = users.find(user => user.userName === userName && user.password === password);






//     if (foundUser) {
//         // alert("Login Successful!");
//         // Redirect or perform other actions for a successful login
//         location.href = "../index.html";
//     } else {
//         alert("Invalid username or password. Please try again or sign up.");
//     }
// });




const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const loginButton = document.getElementById("loginButton")
const passId = document.getElementById("passId")
const userId = document.getElementById("userId")
const newUserNameInput = document.getElementById("userIdNew");
const newEmailInput = document.getElementById("emailIdNew");
const newPassInput = document.getElementById("passIdNew");
const signUpButton = document.getElementById("signUpButton");

registerLink.onclick = () => {
    wrapper.classList.add('active');
}  

loginLink.onclick = () => {
    wrapper.classList.remove('active');
}

signUpButton.addEventListener('click', (event) => {
    event.preventDefault();

    const newUserName = newUserNameInput.value.trim();
    const newEmail = newEmailInput.value.trim();
    const newPassword = newPassInput.value.trim();

    if (!newUserName || !newEmail || !newPassword) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.some(user => user.userName === newUserName);

    if (userExists) {
        alert("Username already exists.");
    } else {
        users.push({ userName: newUserName, email: newEmail, password: newPassword });
        localStorage.setItem('users', JSON.stringify(users));
        alert("Registration successful!");
        newUserNameInput.value = '';
        newEmailInput.value = '';
        newPassInput.value = '';
    }
});

loginButton.addEventListener('click', (event) => {
    event.preventDefault();

    const userName = userId.value.trim();
    const password = passId.value.trim();

    if (!userName || !password) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(user => user.userName === userName && user.password === password);

    if (foundUser) {
        // Login successful → use sessionStorage
        sessionStorage.setItem("authUser", foundUser.userName);
        window.location.href = "/index.html"; // Redirect to home
    } else {
        alert("Invalid username or password!");
    }
});


