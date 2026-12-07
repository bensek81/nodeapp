85

Tue Oct 12 2021 12:00:28 GMT+0000 (temps universel coordonné)

 Calculate area of rectangle using parameterised constructor in java

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
class RectangleShape {
    int area, length, breadth; // Parameterized constructor    RectangleShape(int l, int b)     {        length = l;        breadth = b;     }     void getArea()     {        area = length * breadth;        System.out.println("Area of rectangle : " + area);     }  } public class FindArea  {    public static void main(String[] args) throws IOException    {       BufferedReader br = new BufferedReader(new InputStreamReader(System.in));               int length, breadth;        System.out.println("Please enter length : ");       String strLength = br.readLine();        length = Integer.parseInt(strLength);       System.out.println("Please enter breadth : ");       String strBreadth = br.readLine();        breadth = Integer.parseInt(strBreadth);        RectangleShape rs = new RectangleShape(length, breadth);        rs.getArea();    } }

