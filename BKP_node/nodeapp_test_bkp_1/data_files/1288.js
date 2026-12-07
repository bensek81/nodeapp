1288

Fri Oct 15 2021 11:22:06 GMT+0100 (GMT+01:00)

 java demo try catch finally

public class Main {
    public static void main(String[] args) {
        try {
            int[] myNumbers = {
                1,
                2,
                3
            };
            System.out.println(myNumbers[10]);
        } catch (Exception e) {
            System.out.println("Something went wrong.");
        } finally {
            System.out.println("The 'try catch' is finished.");
        }
    }
}

