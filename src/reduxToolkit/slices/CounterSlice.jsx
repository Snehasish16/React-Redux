import { createSlice } from "@reduxjs/toolkit";

const mySlice = createSlice({
  name: "counter",
  initialState: 0,
  reducers: {
    increment: function (state, action) {
      return state + 10;
    },
    decrement: function (state, action) {
        return state - 1;
    },
    update: function(state,action){
        return state + action.payload
    }
  }
});

export const CountReducer=mySlice.reducer;
export const {increment, decrement, update}=mySlice.actions;
