64

Tue Oct 12 2021 12:00:25 GMT+0000 (temps universel coordonné)

 ArrayList subList(int fromIndex, int toIndex) method in java

import java.util.ArrayList;
import java.util.List;
public class ArrayListSubListMethodExample {
    public static void main(String[] args) {
            try {
                ArrayList < String > al = new ArrayList < String > ();
                al.add("orange");
                al.add("apple");
                al.add("strawberry");
                al.add("banana");
                al.add("mango");
                System.out.println("Given ArrayList: " + al); // get subList using subList() method          List<String> li = al.subList(2, 4);          // printing subList          System.out.println("Sublist of ArrayList: " + li);       }       catch(IndexOutOfBoundsException e)       {          System.out.println("Exception: " + e);       }       catch(IllegalArgumentException ex)       {          System.out.println("Exception: " + ex);       }    } }
                import java.util.ArrayList;
                import java.util.List;
                public class ArrayListSubListMethodExample {
                    public static void main(String[] args) {
                            try {
                                ArrayList < String > al = new ArrayList < String > ();
                                al.add("orange");
                                al.add("apple");
                                al.add("strawberry");
                                al.add("banana");
                                al.add("mango");
                                System.out.println("Given ArrayList: " + al); // get subList using subList() method          System.out.println("End point indices are out of order (fromIndex > toIndex): ");          List<String> li = al.subList(6, 2);          // printing subList          System.out.println("Sublist of ArrayList: " + li);       }       catch(IndexOutOfBoundsException e)       {          System.out.println("Exception: " + e);       }       catch(IllegalArgumentException ex)       {          System.out.println("Exception: " + ex);       }    } }
                                import java.util.ArrayList;
                                import java.util.List;
                                public class ArrayListSubListMethodExample {
                                    public static void main(String[] args) {
                                            try {
                                                ArrayList < String > al = new ArrayList < String > ();
                                                al.add("orange");
                                                al.add("apple");
                                                al.add("strawberry");
                                                al.add("banana");
                                                al.add("mango");
                                                System.out.println("Given ArrayList: " + al); // get subList using subList() method          System.out.println("End index value is out of range: ");          List<String> li = al.subList(2, 6);          // printing subList          System.out.println("Sublist of ArrayList: " + li);       }       catch(IndexOutOfBoundsException e)       {          System.out.println("Exception: " + e);       }       catch(IllegalArgumentException ex)       {          System.out.println("Exception: " + ex);       }    } }

