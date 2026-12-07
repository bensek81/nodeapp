44

Tue Oct 12 2021 12:00:23 GMT+0000 (temps universel coordonné)

 ArrayList addAll(int index, Collection c) method in java

import java.util.ArrayList;
public class ArrayListAddAllMethod {
    public static void main(String[] args) { // creating an empty ArrayList with initial capacity       ArrayList<Integer> al1 = new ArrayList<Integer>(5);       al1.add(11);       al1.add(13);       al1.add(15);       // printing all elements of al1       System.out.println("ArrayList 1 elements: ");       for(Integer number : al1)       {          System.out.println("Number: " + number);       }       // creating another empty ArrayList with initial capacity       ArrayList<Integer> al2 = new ArrayList<Integer>(5);       al2.add(12);       al2.add(14);       al2.add(16);       al2.add(18);       // printing all elements of ArrayList2       System.out.println("ArrayList 2 elements: ");       for(Integer number : al2)       {          System.out.println("Number: " + number);       }       // insert all elements of al2 at third position       al1.addAll(2, al2);       System.out.println("Print all elements: ");       // printing all elements in al1       for(Integer number : al1)       {          System.out.println("Number: " + number);       }    } }
            import java.util.ArrayList;
            public class ArrayListAddMethodExample {
                public static void main(String[] args) { // creating an empty ArrayList with initial capacity       ArrayList<Integer> al = new ArrayList<Integer>(6);       al.add(12);       al.add(14);       al.add(16);       al.add(18);       al.add(20);       // adding element 15 at fourth position       al.add(3, 15);       for(Integer number : al)       {          System.out.println("Number: " + number);       }    } }

