4

Tue Oct 12 2021 10:38:46 GMT+0000 (temps universel coordonné)

 *ngIf and *ngFor in same container

< ng - container * ngIf = "show" > < div * ngFor = "let thing of stuff" > {
    {
        log(thing)
    }
} < span > {
    {
        thing.name
    }
} < /span>   </div > < /ng-container>

