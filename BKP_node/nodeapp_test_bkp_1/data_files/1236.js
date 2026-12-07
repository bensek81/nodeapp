1236

Fri Oct 15 2021 11:22:00 GMT+0100 (GMT+01:00)

 java demo iterator

import java.util.ArrayList;
import java.util.Iterator;

public class Main {
    public static void main(String[] args) {

        // Make a collection
        ArrayList < String > cars = new ArrayList < String > ();
        cars.add("Volvo");
        cars.add("BMW");
        cars.add("Ford");
        cars.add("Mazda");

        // Get the iterator
        Iterator < String > it = cars.iterator();

        // Print the first item
        System.out.println(it.next());
    }
}

