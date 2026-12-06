function loginUser(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "1234") {
        resolve("✅ Login successful!");
      } else {
        reject("❌ Invalid credentials");
      }
    }, 2000);
  });
}

// Call the function
loginUser("admin", "1234")
  .then((msg) => console.log(msg))       // when resolved
  .catch((err) => console.log(err));     // when rejected



function pizzaorder(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (name === "Cheese Burst") {
                resolve("Order placed");
            } else {
                reject(" Sorry! This pizza is not available");
            }
        }, 2000);
    });
}  

// Call the function
pizzaorder("Cheese Burst")
 .then((msg) => console.log(msg))
 .catch((err) => console.log(err))
