console.log("-----------------------------for loop-----------------------------------");

// for Loop

// for (initialization; condition; increment/decrement) {
//   // Code to execute
// }

for (let i = 1; i <= 30; i++) {
  console.log(`Student ${i} is present`);
}
for (let i = 1; i < 30; i++) {
  console.log(`Student ${i} is present`);
}

// example 3 
// table of 2

for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}


// tbale of 3
for (let i = 3; i <= 30; i += 3) {
  console.log(i);
}

// table 5
for (let i = 55; i <= 550; i += 55) {
  console.log(i);
}

// example 5

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'holiday', "rangoliday","goodday",'holiday', "rangoliday","goodday",];
console.log(days.length);
for (let i = 0; i < days.length; i++) {
  console.log(days[i]);
}

// 2) while Loop

// while (condition) {
//   // Code to execute
// }

let countdown = 10;
while (countdown > 0) {
  console.log(`New Year in ${countdown} seconds`);
  countdown--;
}

// while loop example 

let charging = 100;
while(charging >= 20)
{
    // console.log(`battery low , mobile charging is ${charging}`);
    charging--;
    if ( charging >= 20){
        console.log("please plug in")
    }
}

// Do while loop

let password;

do {
    password = prompt("Enter your password:");
} while (password !== "secure123");

console.log("Access granted");
alert("Access granted! Welcome.");

