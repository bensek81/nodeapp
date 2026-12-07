77

Tue Oct 12 2021 12:00:27 GMT+0000 (temps universel coordonné)

 Bresenham's line algorithm

void drawline(int x0, int y0, int x1, int y1) {
    int dx, dy, p, x, y;
    dx = x1 - x0;
    dy = y1 - y0;
    x = x0;
    y = y0;
    p = 2 * dy - dx;
    while (x < x1) {
        if (p >= 0) {
            putpixel(x, y, 7);
            y = y + 1;
            p = p + 2 * dy - 2 * dx;
            x += 1;
        } else {
            putpixel(x, y, 7);
            p = p + 2 * dy;
        }
        x += 1;
    }
}#include<iostream.h> #include<graphics.h>   void drawline(int x0, int y0, int x1, int y1) {     int dx, dy, p, x, y;   	dx=x1-x0; 	dy=y1-y0;   	x=x0; 	y=y0;   	p=2*dy-dx;   	while(x<x1) 	{ 		if(p>=0) 		{ 			putpixel(x,y,7); 			y=y+1; 			p=p+2*dy-2*dx; 		} 		else 		{ 			putpixel(x,y,7); 			p=p+2*dy; 		} 		x=x+1; 	} }   int main() { 	int gdriver=DETECT, gmode, error, x0, y0, x1, y1; 	initgraph(&gdriver, &gmode, "c:\\turboc3\\bgi");   	cout<<"Enter co-ordinates of first point: "; 	cin>>x0>>y0;   	cout<<"Enter co-ordinates of second point: "; 	cin>>x1>>y1; 	drawline(x0, y0, x1, y1);   	return 0; }

static void bresenham(int x1, int y1, int x2, int y2) {
        int m_new = 2 * (y2 - y1);
        int slope_error_new = m_new - (x2 - x1);
        for (int x = x1, y = y1; x <= x2; x++) {
            System.out.print("(" + x + "," + y + ")\n"); // Add slope to increment angle formed              slope_error_new += m_new;                 // Slope error reached limit, time to              // increment y and update slope error.              if (slope_error_new >= 0)              {                  y++;                  slope_error_new -= 2 * (x2 - x1);              }          }      }
            function line(x0, y0, x1, y1) {
                var dx = Math.abs(x1 - x0);
                var dy = Math.abs(y1 - y0);
                var sx = (x0 < x1) ? 1 : -1;
                var sy = (y0 < y1) ? 1 : -1;
                var err = dx - dy;
                while (true) {
                    setPixel(x0, y0); // Do what you need to for this        if ((x0 === x1) && (y0 === y1)) break;       var e2 = 2*err;       if (e2 > -dy) { err -= dy; x0  += sx; }       if (e2 < dx) { err += dx; y0  += sy; }    } }

