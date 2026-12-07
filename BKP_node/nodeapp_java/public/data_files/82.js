82

Tue Oct 12 2021 12:00:27 GMT+0000 (temps universel coordonné)

 Calculate area of rectangle using class in java

// calculate area of rectangle using class in java import java.io.*; class RectangleShape  {    int length, breadth;     void setValue(int l, int b)     {         length = l;         breadth = b;     }    // get area of rectangle    int findArea()     {         return (length * breadth);     } } public class RectangleAreaDemo {    public static void main(String[] args)    {       RectangleJava obj = new RectangleJava();        obj.setValue(10, 5);        System.out.println("Area of rectangle: " + obj.findArea());    } }
import java.util.Scanner;
public class RectangleArea {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Please enter length of rectangle: ");
        double length = sc.nextDouble();
        System.out.println("Please enter width of rectangle: ");
        double width = sc.nextDouble();
        double area = length * width;
        System.out.println("Area of rectangle is: " + area);
        sc.close();
    }
}

