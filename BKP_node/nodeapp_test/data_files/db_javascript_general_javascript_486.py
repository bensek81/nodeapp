==============================
 angular valuechanges get id  
==============================
ngOnInit() {   this.myEventList = this.firestore     .collection('eventList')     .valueChanges({ idField: 'eventId' }); }
  
==============================
486 at  Tue Oct 12 2021 13:26:51 GMT+0100 (GMT+01:00)
==============================
