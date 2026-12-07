869

Mon Oct 04 2021 19:25:35 GMT+0100 (GMT+01:00)

  code-examples  javascript  immediately invoked function expression  ?

(function() {
    statements
})();
(function() {
    /* */ })()
result = (function(a, b) {
    return a - b;
})(100, 42);
console.log(result); // 58
(() => {
    /* */ })()
(function() {
    var aName = "Barry";
})(); // Variable aName is not accessible from the outside scope aName // throws "Uncaught ReferenceError: aName is not defined"

