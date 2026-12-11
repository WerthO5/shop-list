import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE = 'https://dummyjson.com/products';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ limit = 12, skip = 0 }, thunkAPI) => {
    try {
      const response = await axios.get(`${API_BASE}?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data ?? error.message);
    }
  }
);

export const fetchProduct = createAsyncThunk(
  'products/fetchProduct',
  async (id, thunkAPI) => {
    try {
      const response = await axios.get(`${API_BASE}/${id}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data ?? error.message);
    }
  }
);

const initialState = {
  items: [],
  total: 0,
  page: 0,
  status: 'idle',
  error: null,
  product: null,
  detailStatus: 'idle',
  detailError: null,
  filter: '',
  sort: 'title',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Не удалось загрузить данные';
      })
      .addCase(fetchProduct.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.product = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload || 'Не удалось загрузить продукт';
      });
  },
});

export const { setFilter, setSort, setPage } = productsSlice.actions;
export default productsSlice.reducer;
