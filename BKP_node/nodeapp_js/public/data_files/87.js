87

Tue Oct 12 2021 12:26:08 GMT+0000 (temps universel coordonné)

 Error: It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function.

import {
    createStore,
    compose,
    applyMiddleware
} from 'redux';
import thunk from 'redux-thunk';
import reducers from '../reducers';
const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(reducers, composeEnhancer(applyMiddleware(thunk)), );
export default store;

