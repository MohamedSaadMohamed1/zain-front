import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TraderState, Trader, CreateTraderRequest } from '../../types';
import { traderAPI } from '../../services/api';

const initialState: TraderState = {
  traders: [],
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchTraders = createAsyncThunk(
  'trader/fetchTraders',
  async (_, { rejectWithValue }) => {
    try {
      const response = await traderAPI.getAll();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch traders');
    }
  }
);

export const createTrader = createAsyncThunk(
  'trader/createTrader',
  async (traderData: CreateTraderRequest, { rejectWithValue }) => {
    try {
      const response = await traderAPI.create(traderData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create trader');
    }
  }
);

export const toggleTraderStatus = createAsyncThunk(
  'trader/toggleTraderStatus',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await traderAPI.toggleStatus(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to toggle trader status');
    }
  }
);

// Slice
const traderSlice = createSlice({
  name: 'trader',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Traders
    builder
      .addCase(fetchTraders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTraders.fulfilled, (state, action: PayloadAction<Trader[]>) => {
        state.isLoading = false;
        state.traders = action.payload;
      })
      .addCase(fetchTraders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create Trader
    builder
      .addCase(createTrader.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTrader.fulfilled, (state, action: PayloadAction<Trader>) => {
        state.isLoading = false;
        state.traders.push(action.payload);
      })
      .addCase(createTrader.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Toggle Trader Status
    builder.addCase(toggleTraderStatus.fulfilled, (state, action: PayloadAction<Trader>) => {
      const index = state.traders.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.traders[index] = action.payload;
      }
    });
  },
});

export const { clearError } = traderSlice.actions;
export default traderSlice.reducer;
