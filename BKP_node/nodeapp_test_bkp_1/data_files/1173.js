1173

Fri Oct 15 2021 11:21:50 GMT+0100 (GMT+01:00)

 java demo array multi for

public class Main {
    public static void main(String[] args) {
        int[][] myNumbers = {
            {
                1,
                2,
                3,
                4
            },
            {
                5,
                6,
                7
            }
        };
        for (int i = 0; i < myNumbers.length; ++i) {
            for (int j = 0; j < myNumbers[i].length; ++j) {
                System.out.println(myNumbers[i][j]);
            }
        }
    }
}

