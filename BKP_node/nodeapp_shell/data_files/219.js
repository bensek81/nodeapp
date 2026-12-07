219

Mon Oct 04 2021 19:24:21 GMT+0100 (GMT+01:00)

  code-examples  javascript  arraylist of characters  ?

import java.util.ArrayList;
public class Test {
    String words = new String("HELLO GOODBYE!");
    ArrayList < Character > sample = new ArrayList < Character > ();
    for (int i = 0; i < words.length(); i++) {
        sample.add(words.charAt(i));
    }
}

