1225

Fri Oct 15 2021 11:21:59 GMT+0100 (GMT+01:00)

 java demo hashset for each

// Import the HashSet class
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        HashSet < String > cars = new HashSet < String > ();
        cars.add("Volvo");
        cars.add("BMW");
        cars.add("Ford");
        cars.add("BMW");
        cars.add("Mazda");
        for (String i: cars) {
            System.out.println(i);
        }
    }
}

