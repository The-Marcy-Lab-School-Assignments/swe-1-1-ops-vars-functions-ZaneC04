// Basic Variable & Expression Functions
const calculateArea = (width, height) => {
  return width * height
};
// console.log(calculateArea(5, 3));
// 15
// console.log(calculateArea(10, 7));
// 70


const isEven = (number) => {
  if (number % 2 === 0) {
    return true
  } else {
    return false
  }
};
// console.log(isEven(2));
// true
// console.log(isEven(3));
// false
// console.log(isEven(0));
// true


const convertToFahrenheit = (celsius) => {
  return (celsius * 9 / 5) + 32
};
/* console.log(convertToFahrenheit(0));
// 32
console.log(convertToFahrenheit(100));
// 212
console.log(convertToFahrenheit(37)); */
// 98.6


// String & Variable Functions
const createGreeting = (name) => {
  return `Hello, ${name}!`
};
/* console.log(createGreeting('Alice'));
// "Hello, Alice!"
console.log(createGreeting('Bob')); */
// "Hello, Bob!"


const getInitials = (firstName, lastName) => {
  return `${firstName[0]}${lastName[0]}`
};
/* console.log(getInitials('John', 'Doe'));
// "JD"
console.log(getInitials('Mary', 'Jane')); */
// "MJ"


const formatPrice = (price) => {
  return `$${price}.00`
};
/* console.log(formatPrice(5));
// "$5.00"
console.log(formatPrice(10)); */
// "$10.00"


// Function Logic Functions
const getLarger = (num1, num2) => {
  if (num1 > num2) {
    return num1
  } else {
    return num2
  }
};
/* console.log(getLarger(5, 3));
// 5
console.log(getLarger(3, 5));
// 5
console.log(getLarger(10, 10)); */
// 10


const isValidAge = (age) => {
  if (age >= 0 && age <= 120) {
    return true
  } else {
    return false
  }
};
/* console.log(isValidAge(25));
// true
console.log(isValidAge(0));
// true
console.log(isValidAge(120));
// true
console.log(isValidAge(-1));
// false
console.log(isValidAge(121)); */
// false


module.exports = {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
};
