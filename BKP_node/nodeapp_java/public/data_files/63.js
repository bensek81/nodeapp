63

Tue Oct 12 2021 12:00:25 GMT+0000 (temps universel coordonné)

 ArrayList spliterator() method in java

import java.util.ArrayList;
import java.util.Spliterator;
public class ArrayListSpliteratorMethodExample {
    public static void main(String[] args) {
            ArrayList < String > al = new ArrayList < String > ();
            al.add("red");
            al.add("blue");
            al.add("green");
            al.add("yellow");
            al.add("orange"); // creating Spliterator of ArrayList and using spliterator() method       Spliterator<String> iterate = al.spliterator();       System.out.println("ArrayList of colors: ");       // forEachRemaining method of Spliterator       iterate.forEachRemaining((n) -> System.out.println(n));    } }

