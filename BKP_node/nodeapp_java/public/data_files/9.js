9

Tue Oct 12 2021 12:00:19 GMT+0000 (temps universel coordonné)

 @test annotation in junit

# Used in JAVA public class Example {
    @Test public void method() {
        org.junit.Assert.assertTrue(new ArrayList().isEmpty());
    }
}
import junit.framework.*;
public class JavaTest extends TestCase {
    protected int value1, value2; // assigning the values    protected void setUp(){       value1 = 3;       value2 = 3;    }     // test method to add two values    public void testAdd(){       double result = value1 + value2;       assertTrue(result == 6);    } }

