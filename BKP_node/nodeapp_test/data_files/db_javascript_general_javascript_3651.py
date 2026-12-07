==============================
 ngxs Not pushing updated state when data is an Array  
==============================
// It's not a problem with NGXS, it's the reference of JavaScript objects. Easy solution:  @Selector() static todos(state: ToDoStateModel): ToDo[] {   return [...state.todos]; } 
  
==============================
3651 at  Tue Oct 12 2021 13:32:22 GMT+0100 (GMT+01:00)
==============================
