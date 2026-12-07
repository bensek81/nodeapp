1217

Fri Oct 15 2021 11:21:58 GMT+0100 (GMT+01:00)

 java demo hashmap integer

// Import the HashMap class
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {

        // Create a HashMap object called people
        HashMap < String, Integer > people = new HashMap < String, Integer > ();

        // Add keys and values (Name, Age)
        people.put("John", 32);
        people.put("Steve", 30);
        people.put("Angie", 33);

        for (String i: people.keySet()) {
            System.out.println("Name: " + i + " Age: " + people.get(i));
        }
    }
}

