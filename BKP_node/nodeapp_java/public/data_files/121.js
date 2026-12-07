121

Tue Oct 12 2021 12:00:31 GMT+0000 (temps universel coordonné)

 Decimal number to binary in java using recursion

public class DecimalToBinaryUsingRecursion {
    public static void main(String[] args) {
        int inputDecimal = 50;
        System.out.println(toBinary(inputDecimal));
    }
    static int toBinary(int decimal) {
        if (decimal == 0) return 0;
        else return (decimal % 2 + 10 * toBinary(decimal / 2));
    }
}

