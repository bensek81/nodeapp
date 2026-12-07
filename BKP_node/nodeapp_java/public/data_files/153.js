153

Tue Oct 12 2021 12:00:34 GMT+0000 (temps universel coordonné)

 Get current date and time in java 8

// get current date and timein java using Calendar.getTime() method import java.util.Calendar; import java.util.Date; public class UsingCalendarClass {    public static void main(String[] args)    {       Date date = Calendar.getInstance().getTime();       System.out.println(date);    } }
// Get current date and time in java 8 import java.time.LocalDate; import java.time.LocalDateTime; import java.time.LocalTime; public class CurrentDateTimeJava8  {    public static void main(String[] args)     {       LocalDate ld = LocalDate.now();       System.out.println("Current date: " + ld);       // get current time value       LocalTime lt = LocalTime.now();       System.out.println("Current time: " + lt);       // get current date-time value       LocalDateTime ldt = LocalDateTime.now();       System.out.println("Current date-time: " + ldt);    } }
// how to get current date and time in java  // using Date class and System.currentTimeMillis() method import java.util.Date; public class UsingDateClass {    public static void main(String[] args)     {       Date dt = new Date();       System.out.println(dt);       long milliSeconds = System.currentTimeMillis();         Date date = new Date(milliSeconds);       System.out.println(date);     } }
LocalDate localDate = LocalDate.now();

