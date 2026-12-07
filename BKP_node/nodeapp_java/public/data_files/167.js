167

Tue Oct 12 2021 12:00:36 GMT+0000 (temps universel coordonné)

 HashSet iterator() method in java

Set < String > set = new HashSet < String > ();
for (String s: set) {
    System.out.println(s);
} //Java 8: set.forEach(System.out::println);
import java.util.HashSet;
import java.util.Iterator;
public class HashSetIteratorMethodExample {
    public static void main(String[] args) {
            HashSet < String > hs = new HashSet < String > ();
            hs.add("Welcome");
            hs.add("hello");
            hs.add("world");
            hs.add("core");
            hs.add("java");
            System.out.println("HashSet values are: " + hs); // create an Iterator       Iterator<String> value = hs.iterator();       System.out.println("iterator values are: ");       while(value.hasNext())       {          System.out.println(value.next());       }    } }

