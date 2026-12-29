import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getRequestWithToken, postRequestWithToken } from "@/app/api/auth";

// Backend ke asli endpoint yahan daalein
const API_ENDPOINTS = {
  GET_SPIN_STATUS: "/Spin/getSpinStatus",
  PLAY_SPIN: "/Spin/playSpin",
};

export const getSpinStatus = createAsyncThunk(
  "spin/getSpinStatus",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getRequestWithToken(API_ENDPOINTS.GET_SPIN_STATUS);
      return response.data;
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch spin status"
      );
    }
  }
);

export const playSpin = createAsyncThunk(
  "spin/playSpin",
  async (_, { rejectWithValue }) => {
    try {
      const response = await postRequestWithToken(API_ENDPOINTS.PLAY_SPIN);
      return response.data;
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data?.message || "Spin failed"
      );
    }
  }
);

const spinSlice = createSlice({
  name: "spin",
  initialState: {
    spinStatus: null,
    spinResult: null,
    statusLoading: false,
    spinLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSpinStatus.pending, (state) => {
        state.statusLoading = true;
        state.error = null;
      })
      .addCase(getSpinStatus.fulfilled, (state, action) => {
        state.statusLoading = false;
        state.spinStatus = action.payload;
      })
      .addCase(getSpinStatus.rejected, (state, action) => {
        state.statusLoading = false;
        state.error = action.payload;
      })
      .addCase(playSpin.pending, (state) => {
        state.spinLoading = true;
        state.spinResult = null;
        state.error = null;
      })
      .addCase(playSpin.fulfilled, (state, action) => {
        state.spinLoading = false;
        state.spinResult = action.payload;
        state.spinStatus = action.payload;
      })
      .addCase(playSpin.rejected, (state, action) => {
        state.spinLoading = false;
        state.error = action.payload;
      });
  },
});

export default spinSlice.reducer;