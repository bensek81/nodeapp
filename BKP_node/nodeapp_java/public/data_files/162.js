162

Tue Oct 12 2021 12:00:36 GMT+0000 (temps universel coordonné)

 HashSet Object clone() method in java

import java.util.HashSet;
public class HashSetObjectCloneMethodExample {
    public static void main(String[] args) {
            HashSet < String > hs = new HashSet < String > ();
            hs.add("Welcome");
            hs.add("hello");
            hs.add("world");
            hs.add("core");
            hs.add("java");
            System.out.println("HashSet before using clone() method: " + hs); // create new cloned HashSet       HashSet<String> objClone = new HashSet<String>();       // clone HashSet using clone() method       objClone = (HashSet)hs.clone();       // print new HashSet after cloning       System.out.println("HashSet after using clone() method: " + objClone);    } }

