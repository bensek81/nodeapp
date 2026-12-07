==============================
 how to implement read more and readless in angular  
==============================
.show-less {     height: 4rem;     overflow: hidden;     padding: 1rem; }
 showShortDesciption = true   alterDescriptionText() {     this.showShortDesciption = !this.showShortDesciption  }
<div [ngClass]="{'show-less': showShortDesciption}">       <!-- Your Text Here --> </div
<button type="button" (click)="alterDescriptionText()">    { showShortDesciption ? 'SHOW ALL': 'SHOW LESS' }}  </button>
  
==============================
1726 at  Tue Oct 12 2021 13:29:03 GMT+0100 (GMT+01:00)
==============================
