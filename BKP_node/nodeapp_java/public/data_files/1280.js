1280

Tue Oct 12 2021 12:02:39 GMT+0000 (temps universel coordonné)

 factorial program in java

int num1 = 6;
int num2 = 1;
for (int a = 1; a <= num1; a++) {
    num2 = num2 * a;
}
System.out.println(num2);
// Factorial program using recursion public class FactorialRecursion {    public static void main(String[] args)    {       int factorial = 1;       int number = 6;       factorial = factorialFunction(number);       System.out.println("Factorial of " + number + " is : " + factorial);    }    static int factorialFunction(int num)    {       if(num == 0)       {          return 1;       }       else       {          return(num * factorialFunction(num - 1));       }    } }
public class FactorialDemo {
    public static void main(String[] args) {
        int number = 6, factorial = 1;
        for (int a = 1; a <= number; a++) {
            factorial = factorial * a;
        }
        System.out.println("Factorial of " + number + " is : " + factorial);
    }
}
double factorial = 1;
double number = 30;
while (numero != 0) {
    factorial = factorial * number;
    number--;
}
public class Factorial {
    public static void main(String[] args) {
        int num = 6;
        long factorial = multiplyNumbers(num);
        System.out.println("Factorial of " + num + " = " + factorial);
    }
    public static long multiplyNumbers(int num) {
        if (num >= 1) return num * multiplyNumbers(num - 1);
        else return 1;
    }
}

