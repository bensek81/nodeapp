1179

Fri Oct 15 2021 11:21:52 GMT+0100 (GMT+01:00)

 java demo arraylist loop

import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList < String > cars = new ArrayList < String > ();
        cars.add("Volvo");
        cars.add("BMW");
        cars.add("Ford");
        cars.add("Mazda");
        for (int i = 0; i < cars.size(); i++) {
            System.out.println(cars.get(i));
        }
    }
}

