1536

Tue Oct 12 2021 12:03:06 GMT+0000 (temps universel coordonné)

 how does multiplication works in Java

Java provides several arithmetic operations that you can use in your programs.In order to multiply numbers in Java, we will use the asterisk( * ) between each number or variable
public class SumOfElements {
    public static void main(String[] args) {
        int[] a = {
            1,
            2,
            3,
            4,
            5
        };
        int sum = sumArray(a);
        int result = multiply(5, 10);
    }
    private static int multiply(int i, int j) {
            int k = 1;
            int sum = 0;
            while (k <= j) {
                sum = sum + i;
                k++;
            }

