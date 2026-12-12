function mas() {
    alert("clicked");
}


var num = 15
res = (num % 2 == 0) ? "Even" : "Odd"
document.writeln(res)


// 1. Function Declaration
function squareDeclaration() {
  var a = 3;
  console.log(a * a); // 9
}

squareDeclaration();

// 2. Function Expression
var sqr = function () {
  var a = 5;
  console.log(a * a); // 25
};

sqr();

// 3. Arrow Function
const squareArrow = (num) => {
  console.log(num * num); // 36
};

squareArrow(6);