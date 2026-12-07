185

Tue Oct 12 2021 12:00:38 GMT+0000 (temps universel coordonné)

 How to draw Bezier Curve in Android

public class DrawView extends View {
    Paint paint;
    Path path;
    public DrawView(Context context) {
        super(context);
        init();
    }
    public DrawView(Context context, AttributeSet attrs) {
        super(context, attrs);
        init();
    }
    public DrawView(Context context, AttributeSet attrs, int defStyle) {
        super(context, attrs, defStyle);
        init();
    }
    private void init() {
        paint = new Paint();
        paint.setStyle(Paint.Style.STROKE);
    }
    @Override protected void onDraw(Canvas canvas) { // TODO Auto-generated method stub         super.onDraw(canvas);         path = new Path();         paint.setColor(Color.RED);         paint.setStrokeWidth(3);         path.moveTo(34, 259);         path.cubicTo(68, 151, 286, 350, 336, 252);         canvas.drawPath(path, paint);      }

