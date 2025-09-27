import {configureStore} from '@reduxjs/toolkit'
import {CountReducer} from './slices/CounterSlice'

export const store=configureStore({
    reducer: {
        count: CountReducer
    }
})