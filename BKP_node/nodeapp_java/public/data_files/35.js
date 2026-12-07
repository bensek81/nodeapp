35

Tue Oct 12 2021 12:00:22 GMT+0000 (temps universel coordonné)

 Android Splash Screen

//MainActivity.java  import androidx.appcompat.app.AppCompatActivity; import android.os.Bundle;  public class MainActivity extends AppCompatActivity {      @Override     protected void onCreate(Bundle savedInstanceState) {         super.onCreate(savedInstanceState);         setContentView(R.layout.activity_main);     } }  //splashscreen.java  import android.app.Activity; import android.content.Intent; import android.os.Bundle; import android.os.Handler;  public class splashscreen extends Activity {     @Override     public void onCreate(Bundle savedInstanceState) {         super.onCreate(savedInstanceState);         setContentView(R.layout.splashscreen);          //Splash Screen duration         int secondsDelayed = 1;         new Handler().postDelayed(new Runnable() {             public void run() {                 startActivity(new Intent(splashscreen.this, MainActivity.class));                 finish();             }         }, secondsDelayed * 3000);     } }  //activity_main.xml  <?xml version="1.0" encoding="utf-8"?> <androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"     xmlns:app="http://schemas.android.com/apk/res-auto"     xmlns:tools="http://schemas.android.com/tools"     android:layout_width="match_parent"     android:layout_height="match_parent"     tools:context=".MainActivity">      <TextView         android:layout_width="wrap_content"         android:layout_height="wrap_content"         android:text="Hello World!"         app:layout_constraintBottom_toBottomOf="parent"         app:layout_constraintLeft_toLeftOf="parent"         app:layout_constraintRight_toRightOf="parent"         app:layout_constraintTop_toTopOf="parent" />  </androidx.constraintlayout.widget.ConstraintLayout>  //splashscreen.xml  <?xml version="1.0" encoding="utf-8"?> <LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"     android:orientation="vertical" android:layout_width="match_parent"     android:layout_height="match_parent"     android:background="@drawable/splashlogo"      />        Source: https://github.com/Lunox-Code/SplashScreen
///*********************declarling time here********************     private static int SPLASH_TIME_OUT = 4000;      @Override     protected void onCreate(Bundle savedInstanceState) {         super.onCreate(savedInstanceState);          //This  code is used for hide the sheek bar of application************************************         getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN,WindowManager.LayoutParams.FLAG_FULLSCREEN);         //***********************************************************************************************          setContentView(R.layout.activity_main);  // this code is for splash screen ************************************************         new Handler().postDelayed(new Runnable() {             @Override             public void run() {                 Intent intent = new Intent(MainActivity.this,HomeActivity.class);                 startActivity(intent);                 finish();             }         },SPLASH_TIME_OUT);     }
public class MainActivity extends AppCompatActivity {
    private static int SPLASH_TIME_OUT = 5000;
    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        new Handler().postDelayed(new Runnable() {
                @override public void run() {
                    Intent homeIntent = new Intent(MainActivity.this, HomeActivity.class);
                    startActivity(homeIntent);
                    finish();
                }, SPLASH_TIME_OUT);
        }
    }

