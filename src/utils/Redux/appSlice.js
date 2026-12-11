import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    sidePanel: true,
  },
  reducers: {
    toggleSidePanel: (state) => {
      state.sidePanel = !state.sidePanel;
    },
    disableSidePanel: (state) => {
      state.sidePanel = false;
    },
  },
});

export const { toggleSidePanel ,disableSidePanel} = appSlice.actions;
export default appSlice.reducer;