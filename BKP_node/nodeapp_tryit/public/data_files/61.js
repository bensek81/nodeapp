61

Fri Oct 15 2021 10:19:58 GMT+0000 (temps universel coordonné)

php func return strict

< ? php declare(strict_types = 1); // strict requirement
function addNumbers(float $a, float $b) : float {
    return $a + $b;
}
echo addNumbers(1.2, 5.2); ?
>

