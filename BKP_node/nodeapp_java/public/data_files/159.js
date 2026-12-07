159

Tue Oct 12 2021 12:00:35 GMT+0000 (temps universel coordonné)

 Given an integer, , print its first multiples. Each multiple (where ) should be printed on a new line in the form: N x i = result.

int sum;
for (int i = 1; i <= 10; i++) {
    sum = n * i;
    System.out.println(n + " x " + i + " = " + sum);
}

