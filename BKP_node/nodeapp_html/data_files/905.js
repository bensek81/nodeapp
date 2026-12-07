905

Mon Oct 04 2021 19:25:39 GMT+0100 (GMT+01:00)

  code-examples  javascript  ionic modal navbar not showing  ?

// change <ion-navbar> to <ion-toolbar> // before <ion-navbar primary  *navbar>   <ion-title>Bug</ion-title>   <ion-buttons end>     <button (click)="close()">       <ion-icon name="close" ></ion-icon>     </button>   </ion-buttons> </ion-navbar >  // after <ion-toolbar primary >   <ion-title>Fixed</ion-title>   <ion-buttons end>     <button (click)="close()">       <ion-icon name="close" ></ion-icon>     </button>   </ion-buttons> </ion-toolbar>

