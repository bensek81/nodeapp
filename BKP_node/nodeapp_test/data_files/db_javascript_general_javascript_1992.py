==============================
 ionic modal navbar not showing  
==============================
// change <ion-navbar> to <ion-toolbar> // before <ion-navbar primary  *navbar>   <ion-title>Bug</ion-title>   <ion-buttons end>     <button (click)="close()">       <ion-icon name="close" ></ion-icon>     </button>   </ion-buttons> </ion-navbar >  // after <ion-toolbar primary >   <ion-title>Fixed</ion-title>   <ion-buttons end>     <button (click)="close()">       <ion-icon name="close" ></ion-icon>     </button>   </ion-buttons> </ion-toolbar>
  
==============================
1992 at  Tue Oct 12 2021 13:29:30 GMT+0100 (GMT+01:00)
==============================
