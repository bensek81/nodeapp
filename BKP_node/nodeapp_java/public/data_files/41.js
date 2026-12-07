41

Tue Oct 12 2021 12:00:23 GMT+0000 (temps universel coordonné)

 ArrayList E get(int index) method in java

import java.util.ArrayList;
public class ArrayListGetExample {
    public static void main(String[] args) {
        ArrayList < String > al = new ArrayList < String > ();
        al.add("lion");
        al.add("tiger");
        al.add("deer");
        al.add("cheetah");
        al.add("elephant");
        al.add("fox");
        al.add("hyenas");
        al.add("jackal");
        System.out.println("Get second element of ArrayList: " + al.get(1));
        System.out.println("Get third element of ArrayList: " + al.get(2));
        System.out.println("Get fifth element of ArrayList: " + al.get(4));
        System.out.println("Get sixth element of ArrayList: " + al.get(5));
    }
}
import java.util.ArrayList;
public class ArrayListSetMethodExample {
    public static void main(String[] args) {
            ArrayList < String > names = new ArrayList < String > (5);
            names.add("vinay");
            names.add("ajay");
            names.add("vijay");
            names.add("bharat");
            names.add("dinesh");
            System.out.println("ArrayList before using set() method: " + names); // change vijay name to chandan       System.out.println("ArrayList after using set() method: ");       names.set(2, new String("chandan"));       for(int a = 0; a < 5; a++)       {          System.out.println(names.get(a).toString());       }    } }
            get(index);
            List < String > cities = new ArrayList < String > ();
            cities.add("Tuguegarao City");
            cities.add("Tabuk City");
            cities.add("Davao City");
            System.out.println(cities.get(1)); //prints "Tabuk City"
            import java.util.ArrayList;
            import java.util.Arrays;
            public class ArrayListExample {
                public static void main(String[] args) {
                        ArrayList < String > list = new ArrayList < > (Arrays.asList("alex", "brian", "charles", "dough"));
                        String firstName = list.get(0); //alex         String secondName = list.get(1);        //brian                   System.out.println(firstName);         System.out.println(secondName);     } }

