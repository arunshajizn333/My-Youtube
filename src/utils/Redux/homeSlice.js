import { createSlice } from "@reduxjs/toolkit";

const homeSlice = createSlice({
  name: "home",
  initialState: {
    apiData: [],
  },
  reducers: {
    addData: (state,action) => {
      state.apiData = action.payload;
    },
   
  },
});

export const { toggleSidePanel ,disableSidePanel} = homeSlice.actions;
export default homeSlice.reducer;