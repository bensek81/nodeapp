==============================
 redux devtools with middleware  
==============================
import { applyMiddleware, compose, createStore } from "redux"; import thunk from "redux-thunk"; import rootReducer from "./rootReducer";  // for this we'll use Redux "compose" function const enhancers = compose(   applyMiddleware(thunk), // your own middleware   window.devToolsExtension ? window.__REDUX_DEVTOOLS_EXTENSION__() : (f) => f );// devtools middleware  export const store = createStore(rootReducer, enhancers); 
  
==============================
4152 at  Tue Oct 12 2021 13:33:12 GMT+0100 (GMT+01:00)
==============================
