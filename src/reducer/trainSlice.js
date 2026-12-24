import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedTrain: null,
};

const trainSlice = createSlice({
  name: 'selectedTrain',
  initialState,
  reducers: {
    selectedTrain: (state, action) => {
      state.selectedTrain = action.payload;
    },
    reset: () => initialState,
  },
});

export const { selectedTrain, reset } = trainSlice.actions;
export default trainSlice.reducer;