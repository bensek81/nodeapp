148

Tue Oct 12 2021 12:00:34 GMT+0000 (temps universel coordonné)

 Find minimum and maximum values in a java array

// Java program to find maximum and minimum number without using array import java.util.Scanner; public class MaximumMinimumWithoutArray {    public static void main(String[] args)    {       Scanner sc = new Scanner(System.in);       System.out.println("Please enter total number: ");       int numbers = sc.nextInt();       int maximum = Integer.MIN_VALUE;       int minimum = Integer.MAX_VALUE;       System.out.println("Please enter " + numbers + " numbers.");       for(int a = 0; a < numbers; a++)       {          int current = sc.nextInt();          if(current > maximum)          {             maximum = current;          }          if(current < minimum)          {             minimum = current;          }       }       System.out.println("largest of " + numbers + " numbers is: " + maximum);       System.out.println("smallest of " + numbers + " numbers is: " + minimum);       sc.close();    } }
private static int findMin(int[] array) {
    int min = array[0];
    for (int i = 1; i < array.length; i++) {
        if (min > array[i]) {
            min = array[i];
        }
    }
    return min;
}
// Find minimum and maximum values in a java array public class MaxMinValueInArray {    public static void main(String[] args)     {       int[] arrNumber = new int[]{50, 150, 250, 500, 160, 530};       int maximum = maxNumber(arrNumber);       System.out.println("Maximum value : " + maximum);       // calling min function java       int minimum = minNumber(arrNumber);       System.out.println("Minimum value : " + minimum);    }    // java find max in array    public static int maxNumber(int[] arr)    {       int maximumValue = arr[0];       for(int a = 1; a < arr.length; a++)       {          if(arr[a] > maximumValue)          {             maximumValue = arr[a];          }       }       return maximumValue;    }    // java min of array    public static int minNumber(int[] arr)    {       int minimumValue = arr[0];       // find minimum value in array java       for(int a = 1; a < arr.length; a++)       {          if(arr[a] < minimumValue)          {             minimumValue = arr[a];          }       }       return minimumValue;    } }
public class MinimumNumber {
    public static void main(String[] args) {
        int[] arr = new int[] {
            2,
            3,
            4,
            1
        };
        int min = arr[0];
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] < min) {
                min = arr[i];
            }
        }
        System.out.println("Minimum Number in array:" + min);
    }
}
Integer[] num = {
    2,
    4,
    7,
    5,
    9
}; // using Collections.min() to find minimum element         // using only 1 line.         int min1 = Collections.min(Arrays.asList(num));          // using Collections.max() to find maximum element         // using only 1 line.         int max1 = Collections.max(Arrays.asList(num));          System.out.println(min1); // 2          System.out.println(max1); // 9

