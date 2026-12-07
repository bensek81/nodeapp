142

Tue Oct 12 2021 12:00:33 GMT+0000 (temps universel coordonné)

 Factorial from 1 to 10 in java

// Factorial from 1 to 10 in java public class FactorialFrom1To10 {    public static void main(String[] args)    {       int count;       long factorial = 1;       System.out.printf("%4s0s\n", "Number", "Factorials");       for(count = 1; count <= 10; count++)       {          factorial *= count;          System.out.printf("M%,30d\n", count, factorial);       }    } }
public class FactorialDemo {
    public static void main(String[] args) {
        int number = 6, factorial = 1;
        for (int a = 1; a <= number; a++) {
            factorial = factorial * a;
        }
        System.out.println("Factorial of " + number + " is : " + factorial);
    }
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

