39

Tue Oct 12 2021 12:00:23 GMT+0000 (temps universel coordonné)

 Area of a Circle in Java Programming

import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        double R, A;
        Scanner sc = new Scanner(System.in);
        R = sc.nextDouble();
        A = 3.14159 * R * R;
        System.out.printf("A=%.4f\n", A);
    }
}

