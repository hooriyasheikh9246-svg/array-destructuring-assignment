// 1. ARRAY DESTRUCTURING


// Task 1: E-Commerce Product Details
const product = ["Nike Shoes", 4500, "Black", "Available"];
const [productName, productPrice, productColor, availabilityStatus] = product;

console.log("=== Task 1: E-Commerce Product Details ===");
console.log(
  `Product: ${productName} | Price: PKR ${productPrice} | Color: ${productColor} | Status: ${availabilityStatus}`
);

// Sample test with different values
const altProduct = ["Wireless Headphones", 6800, "White", "Out of Stock"];
const [altName, altPrice, altColor, altStatus] = altProduct;
console.log(
  `Sample -> Product: ${altName} | Price: PKR ${altPrice} | Color: ${altColor} | Status: ${altStatus}`
);

// Task 2: Restaurant Order Management
const order = ["Ali", "Pizza", 2, 1500, "Cash"];
const [customerName, foodItem, ...remainingOrderDetails] = order;
const [quantity, itemPrice, paymentMethod] = remainingOrderDetails;

console.log("\n=== Task 2: Restaurant Order Management ===");
console.log(
  `Order Summary -> Customer: ${customerName}, Item: ${foodItem}, Quantity: ${quantity}, Price: PKR ${itemPrice}, Payment: ${paymentMethod}`
);

// Sample test with different values
const altOrder = ["Hooria", "Biryani", 3, 650, "Card"];
const [altCustomer, altFood, ...altRestDetails] = altOrder;
const [altQty, altItemPrice, altPayMethod] = altRestDetails;
console.log(
  `Sample -> Customer: ${altCustomer}, Item: ${altFood}, Quantity: ${altQty}, Price: PKR ${altItemPrice}, Payment: ${altPayMethod}`
);

// Task 3: Weather Application
const weather = ["Karachi", 32, "Sunny", 65];
let [cityName, temperature, weatherCondition, humidity] = weather;

// Swap temperature and humidity without a third variable
[temperature, humidity] = [humidity, temperature];

// Array with only city name and default temperature
const fallbackWeatherEntry = ["Lahore"];
const [fallbackCity, defaultTemperature = 25] = fallbackWeatherEntry;

console.log("\n=== Task 3: Weather Application ===");
console.log(
  `City: ${cityName} | Condition: ${weatherCondition} | Swapped Temp: ${temperature} | Swapped Humidity: ${humidity}`
);
console.log(
  `Fallback City: ${fallbackCity} | Default Temperature: ${defaultTemperature}°C`
);

// 2. OBJECT DESTRUCTURING

// Task 1: User Profile Page
const user = {
  name: "Ayesha",
  email: "ayesha@example.com",
  age: 24,
  city: "Karachi",
  profession: "Frontend Developer",
};
const { name: userName, email: userEmail, profession: jobTitle } = user;

console.log("\n=== Task 1: User Profile Page ===");
console.log(
  `Profile -> Name: ${userName} | Email: ${userEmail} | Job Title: ${jobTitle}`
);

// Sample test with different values
const altUser = {
  name: "Bilal",
  email: "bilal@example.com",
  age: 27,
  city: "Islamabad",
  profession: "Backend Engineer",
};
const { name: altUserName, email: altUserEmail, profession: altJobTitle } = altUser;
console.log(
  `Sample -> Name: ${altUserName} | Email: ${altUserEmail} | Job Title: ${altJobTitle}`
);

// Task 2: Online Shopping Checkout
const customer = {
  name: "Ahmed",
  address: {
    city: "Karachi",
    area: "Gulshan",
    postalCode: 75300,
  },
  payment: {
    method: "Cash on Delivery",
    status: "Pending",
  },
};
const {
  name: checkoutCustomerName,
  address: { city: checkoutCity, area: checkoutArea },
  payment: { method: checkoutPaymentMethod, status: checkoutPaymentStatus },
} = customer;

console.log("\n=== Task 2: Online Shopping Checkout ===");
console.log(
  `Checkout Summary -> Customer: ${checkoutCustomerName} | City: ${checkoutCity} | Area: ${checkoutArea} | Payment: ${checkoutPaymentMethod} (${checkoutPaymentStatus})`
);

// Sample test with different values
const altCustomer = {
  name: "Zainab",
  address: {
    city: "Karachi",
    area: "PECHS",
    postalCode: 75400,
  },
  payment: {
    method: "Online Transfer",
    status: "Paid",
  },
};
const {
  name: altCheckoutName,
  address: { city: altCheckoutCity, area: altCheckoutArea },
  payment: { method: altPayMethodName, status: altPayStatus },
} = altCustomer;
console.log(
  `Sample -> Customer: ${altCheckoutName} | City: ${altCheckoutCity} | Area: ${altCheckoutArea} | Payment: ${altPayMethodName} (${altPayStatus})`
);

// Task 3: Employee Dashboard
const employee = {
  employeeName: "Sara",
  designation: "UI Designer",
  salary: 80000,
};
const {
  employeeName: name,
  designation: employeeJobTitle,
  salary,
  department = "Not Assigned",
} = employee;

console.log("\n=== Task 3: Employee Dashboard ===");
console.log(
  `Employee -> Name: ${name} | Job Title: ${employeeJobTitle} | Salary: PKR ${salary} | Department: ${department}`
);

// Sample test with different values (including department)
const altEmployee = {
  employeeName: "Hamza",
  designation: "QA Lead",
  salary: 95000,
  department: "Engineering",
};
const {
  employeeName: altEmpName,
  designation: altEmpRole,
  salary: altSalary,
  department: altDepartment = "Not Assigned",
} = altEmployee;
console.log(
  `Sample -> Name: ${altEmpName} | Job Title: ${altEmpRole} | Salary: PKR ${altSalary} | Department: ${altDepartment}`
);

// ==========================================
// 3. CALLBACK FUNCTIONS
// ==========================================

// Task 1: Food Delivery Application
function placeOrder(foodName, onOrderComplete) {
  const confirmationMessage = `Your ${foodName} order has been placed successfully!`;
  onOrderComplete(confirmationMessage);
}

console.log("\n=== Task 1: Food Delivery Application ===");
placeOrder("Pizza", (message) => {
  console.log(message);
});
placeOrder("Zinger Burger", (message) => {
  console.log(`Sample -> ${message}`);
});

// Task 2: Payment Processing System
function processPayment(amount, onPaymentResult) {
  if (amount > 0) {
    onPaymentResult(`Payment of PKR ${amount} was successful!`);
  } else {
    onPaymentResult("Payment failed! Amount must be greater than zero.");
  }
}

console.log("\n=== Task 2: Payment Processing System ===");
processPayment(2500, (resultMessage) => {
  console.log(resultMessage);
});
processPayment(0, (resultMessage) => {
  console.log(`Sample -> ${resultMessage}`);
});

// Task 3: Student Result Management System
function calculateResult(studentName, marks, onResultCalculated) {
  const passingMarks = 50;
  const status = marks >= passingMarks ? "Passed" : "Failed";
  onResultCalculated({ studentName, marks, status });
}

console.log("\n=== Task 3: Student Result Management System ===");
calculateResult("Ayesha", 78, ({ studentName, marks, status }) => {
  console.log(
    `Result for ${studentName}: ${marks} marks — ${status} the exam.`
  );
});
calculateResult("Omar", 42, ({ studentName, marks, status }) => {
  console.log(
    `Sample -> Result for ${studentName}: ${marks} marks — ${status} the exam.`
  );
});

// ==========================================
// 4. HIGHER-ORDER FUNCTIONS
// ==========================================

// Task 1: E-Commerce Discount System
const prices = [1000, 2500, 4000, 5000, 8000];
const discountedPrices = prices.map((price) => price * 0.9);

console.log("\n=== Task 1: E-Commerce Discount System ===");
console.log("Original Prices:", prices);
console.log("Discounted Prices (10% off):", discountedPrices);

// Sample test with different values
const samplePrices = [1200, 3000, 6500];
const sampleDiscountedPrices = samplePrices.map((price) => price * 0.9);
console.log("Sample Original Prices:", samplePrices);
console.log("Sample Discounted Prices:", sampleDiscountedPrices);

// Task 2: Job Portal — Filter Eligible Candidates
const candidates = [
  { name: "Ali", experience: 1 },
  { name: "Sara", experience: 3 },
  { name: "Ahmed", experience: 5 },
  { name: "Zara", experience: 2 },
  { name: "Usman", experience: 4 },
];
const shortlistedCandidates = candidates.filter(
  (candidate) => candidate.experience >= 3
);

console.log("\n=== Task 2: Job Portal — Filter Eligible Candidates ===");
console.log("Shortlisted Candidates:", shortlistedCandidates);
console.log("Total Shortlisted Candidates:", shortlistedCandidates.length);

// Sample test with different values
const sampleCandidates = [
  { name: "Nadia", experience: 2 },
  { name: "Tariq", experience: 6 },
  { name: "Sana", experience: 3 },
];
const sampleShortlisted = sampleCandidates.filter(
  (candidate) => candidate.experience >= 3
);
console.log("Sample Shortlisted Candidates:", sampleShortlisted);
console.log("Sample Total Shortlisted:", sampleShortlisted.length);

// Task 3: Shopping Cart Total Calculator
const cart = [
  { product: "Shoes", price: 3000, quantity: 2 },
  { product: "Shirt", price: 1500, quantity: 3 },
  { product: "Watch", price: 5000, quantity: 1 },
];
const itemSubtotals = cart.map((item) => ({
  product: item.product,
  subtotal: item.price * item.quantity,
}));
const finalCartBill = itemSubtotals.reduce(
  (total, item) => total + item.subtotal,
  0
);

console.log("\n=== Task 3: Shopping Cart Total Calculator ===");
itemSubtotals.forEach((item) => {
  console.log(`${item.product} Subtotal: PKR ${item.subtotal}`);
});
console.log(`Final Cart Bill: PKR ${finalCartBill}`);

// Sample test with different values
const sampleCart = [
  { product: "Backpack", price: 2200, quantity: 1 },
  { product: "Cap", price: 800, quantity: 2 },
];
const sampleSubtotals = sampleCart.map((item) => ({
  product: item.product,
  subtotal: item.price * item.quantity,
}));
const sampleFinalBill = sampleSubtotals.reduce(
  (total, item) => total + item.subtotal,
  0
);
console.log("Sample Subtotals:", sampleSubtotals);
console.log(`Sample Final Cart Bill: PKR ${sampleFinalBill}`);