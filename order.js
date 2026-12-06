function placeOrder(food) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (food) {
        console.log(`📦 Order placed for: ${food}`);
        resolve(food);
      } else {
        reject("❌ No food item specified");
      }
    }, 1000);
  });
}

function processPayment(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`💳 Payment processed for ${food}`);
      resolve(food);
    }, 1000);
  });
}

function prepareOrder(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🍳 ${food} is being prepared`);
      resolve(food);
    }, 1500);
  });
}

function deliverOrder(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🚚 ${food} delivered successfully`);
      resolve();
    }, 1000);
  });
}

function feedback(food) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`⭐ ${food} is very delicious`);
      resolve();
    }, 1000);
  });
}


//-----------------------------------------2nd-----------------------------------

function placeOrder(dessert) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (dessert) {
        console.log(`📦 Order placed for: ${dessert}`);
        resolve(dessert);
      } else {
        reject("❌ No food item specified");
      }
    }, 1000);
  });
}

function processPayment(dessert) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`💳 Payment processed for ${dessert}`);
      resolve(dessert);
    }, 1000);
  });
}

function prepareOrder(dessert) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🍳 ${dessert} is being prepared`);
      resolve(dessert);
    }, 1500);
  });
}

function deliverOrder(dessert) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`🚚 ${dessert} delivered successfully`);
      resolve();
    }, 1000);
  });
}

function feedback(dessert) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`⭐ ${dessert} is very delicious`);
      resolve();
    }, 1000);
  });
}


// Add this below the above functions in the same file

async function startOrder() {
  try {
    const food = await placeOrder("Paneer Butter Masala");
    await processPayment(food);
    await prepareOrder(food);
    await deliverOrder(food);
    console.log("✅ Order completed!");
    await feedback(food);
    const dessert = await placeOrder("Rasmalai");
    await processPayment(dessert);
    await prepareOrder(dessert);
    await deliverOrder(dessert);
    console.log("✅ Order completed!");
    await feedback(dessert);
  } catch (error) {
    console.error("❗ Error:", error);
  }
}

startOrder();
