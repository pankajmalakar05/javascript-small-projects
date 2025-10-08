const passwordBox = document.getElementById("password");
const length = 12;

const UpperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";

const allChars = UpperCase + lowerCase + number;

function createPassword(){
    let password = "";
    password += UpperCase[Math.floor(Math.random() * UpperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += number[Math.floor(Math.random() * number.length)];

    while(length > password.length){
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    passwordBox.value = password;
}

function copypassword(){
    navigator.clipboard.writeText(passwordBox.value)
    .then(() => alert("Password copied!"))
    .catch(err => console.error("Failed to copy:", err));
}

