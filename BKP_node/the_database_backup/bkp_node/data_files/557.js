557

Mon Oct 04 2021 19:25:00 GMT+0100 (GMT+01:00)

  code-examples  javascript  format money javascript commas  ?

function formatMoney(n) {
    return "$ " + (Math.round(n * 100) / 100).toLocaleString();
}
n = 2123000; // =>2,123,000
var n = 34523453.345 n.toLocaleString()
"34,523,453.345"
x.toString().toLocaleString(); // x must be a number

