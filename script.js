
let userTableNumber = prompt("Enter Your Table Number");

let userTableLength = prompt("Enter Your Table Length");

if (userTableNumber == "" || userTableNumber == null) {
    alert("Please Enter Your Table Number");
}
if (userTableLength == "" || userTableLength == null) {
    userTableLength = 10;
}

for (let i = 1; i <= userTableLength; i++) {
    document.write(userTableNumber + "x" + i + "=" + userTableNumber * i + "<br>");
}














