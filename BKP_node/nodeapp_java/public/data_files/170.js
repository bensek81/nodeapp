170

Tue Oct 12 2021 12:00:37 GMT+0000 (temps universel coordonné)

 How can I put a parameter into a localized string in Android?

// I use this in my string resource.  <string name="duration"><xliff:g id="minutes" example="42" >%s</xliff:g> mins <xliff:g id="seconds" example="28" >%s</xliff:g> secs</string> // Which prints xx mins yy secs when you call:  getString(R.string.duration, minutes, seconds);

