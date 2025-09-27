import React from 'react'
import { legacy_createStore, combineReducers } from "redux"
import colorReducer from './reducers/colorReducer';
import countReducer from './reducers/countReducer';

const allReducers = combineReducers({
    count: countReducer,
    color: colorReducer
})

const Store = legacy_createStore(allReducers)


export default Store;