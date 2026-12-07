1238

Fri Oct 15 2021 11:22:00 GMT+0100 (GMT+01:00)

 java demo iterator remove

import java.util.ArrayList;
import java.util.Iterator;

public class Main {
    public static void main(String[] args) {
        ArrayList < Integer > numbers = new ArrayList < Integer > ();
        numbers.add(12);
        numbers.add(8);
        numbers.add(2);
        numbers.add(23);
        Iterator < Integer > it = numbers.iterator();
        while (it.hasNext()) {
            Integer i = it.next();
            if (i < 10) {
                it.remove();
            }
        }
        System.out.println(numbers);
    }
}

