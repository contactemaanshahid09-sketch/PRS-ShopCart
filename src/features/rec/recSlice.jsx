import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Local Recommendation System (no API key)
export const fetchRecommendations = createAsyncThunk(
  'rec/fetchRecommendations',
  async (cartItems, { getState, rejectWithValue }) => {
    try {
      const allProducts = getState().products.items; // all products from store

      if (!allProducts.length) return [];

      // Collect all categories in the cart
      const cartCategories = [...new Set(cartItems.map(i => i.category))]; 

      // Filter products similar to cart category or nearby price range
      const recommended = allProducts
        .filter(p =>
          cartCategories.includes(p.category) &&
          !cartItems.some(i => i.id === p.id)
        )
        // .slice(0, 5); // limit 5 items

      // If no category match, recommend random 5
      if (!recommended.length) {
        return allProducts
          .filter(p => !cartItems.some(i => i.id === p.id))
          .sort(() => 0.5 - Math.random())
          .slice(0, 5);
      }

      return recommended;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const aiSlice = createSlice({
  name: 'ai',
  initialState: { recommendations: [], status: 'idle', error: null },
  reducers: {
    clearRecommendations: (state) => {
      state.recommendations = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecommendations.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.recommendations = action.payload;
      })
      .addCase(fetchRecommendations.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { clearRecommendations } = aiSlice.actions;
export default aiSlice.reducer;
