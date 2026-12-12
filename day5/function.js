// ==========================================
// 1. FUNCTION DECLARATION (Normal Function)
// Uses the `function` keyword followed by a function name (`square`).
// Hoisted to the top of its scope, so it can be called before or after declaration.
// ==========================================
function square() {
  var a = 3; // Declare a local variable with value 3
  console.log(a * a); // Multiply `a` by itself (3 * 3) and print 9 to the console
}

square(); // Invoke/call the `square` function -> Output: 9


// ==========================================
// 2. FUNCTION EXPRESSION
// Defines an anonymous function (no name after `function`) and assigns it to a variable (`sqr`).
// Must be defined before calling it.
// ==========================================
var sqr = function () {
  var a = 5; // Declare a local variable with value 5
  console.log(a * a); // Multiply `a` by itself (5 * 5) and print 25 to the console
};

sqr(); // Invoke/call via the variable name `sqr` -> Output: 25


// ==========================================
// 3. ARROW FUNCTION (Single Parameter)
// Uses `=>` syntax instead of the `function` keyword and is assigned to a variable (`sq`).
// Single parameter `a` does not require parentheses `()`.
// Single expression body implicitly returns without `{}` or `return`.
// ==========================================
var sq = a => console.log(a * a); // Squares parameter `a` and logs the result

sq(10); // Pass argument `10` -> 10 * 10 -> Output: 100


// ==========================================
// 4. ARROW FUNCTION (Multiple Parameters)
// Multiple parameters (`a, b`) must be wrapped in parentheses `()`.
// ==========================================
var add = (a, b) => console.log(a + b); // Adds `a` and `b` and logs the sum

add(10, 20); // Pass arguments `10` and `20` -> 10 + 20 -> Output: 30