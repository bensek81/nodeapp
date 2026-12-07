==============================
 make border rounded flutter  
==============================
Container(   decoration: BoxDecoration(     border: Border.all(       color: Colors.red[500],     ),     color: Colors.green[500],     borderRadius: BorderRadius.all(Radius.circular(20))   ),   child: ... )
Container(   decoration: BoxDecoration(     border: Border.all(       color: Colors.red[500],     ),     borderRadius: BorderRadius.all(Radius.circular(20))   ),   child: ... )
decoration: BoxDecoration(   borderRadius: BorderRadius.circular(10) ),
RawMaterialButton(   onPressed: () {},   elevation: 2.0,   fillColor: Colors.white,   child: Icon(     Icons.pause,     size: 35.0,   ),   padding: EdgeInsets.all(15.0),   shape: CircleBorder(), )
 borderRadius: BorderRadius.all(Radius.circular(5.0))
  
==============================
3520 at  Tue Oct 12 2021 13:32:08 GMT+0100 (GMT+01:00)
==============================
