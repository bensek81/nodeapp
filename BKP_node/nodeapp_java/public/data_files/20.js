20

Tue Oct 12 2021 12:00:20 GMT+0000 (temps universel coordonné)

 12 hours to 24 hours java

String result = // Text representing the value of our date-time object.     LocalTime.parse(                                  // Class representing a time-of-day value without a date and without a time zone.         "03:30 PM" ,                                  // Your `String` input text.         DateTimeFormatter.ofPattern(                  // Define a formatting pattern to match your input text.             "hh:mm a" ,             Locale.US                                 // `Locale` determines the human language and cultural norms used in localization. Needed here to translate the `AM` & `PM` value.         )                                             // Returns a `DateTimeFormatter` object.     )                                                 // Return a `LocalTime` object.     .format( DateTimeFormatter.ofPattern("HH:mm") )   // Generate text in a specific format. Returns a `String` object. ;

