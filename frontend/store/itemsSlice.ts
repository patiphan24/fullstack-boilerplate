import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

// ── Types ─────────────────────────────────────────────────────────────────────
export interface Item {
  id: number;
  name: string;
}

interface ItemsState {
  list: Item[];
  status: 'idle' | 'loading' | 'failed';
}

// ── Thunks ────────────────────────────────────────────────────────────────────
export const fetchItems = createAsyncThunk('items/fetchAll', async () => {
  const res = await fetch('/api/items');
  if (!res.ok) throw new Error('Failed to fetch items');
  return (await res.json()) as Item[];
});

export const addItem = createAsyncThunk('items/add', async (name: string) => {
  const res = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error('Failed to add item');
  return (await res.json()) as Item;
});

// ── Slice ─────────────────────────────────────────────────────────────────────
const itemsSlice = createSlice({
  name: 'items',
  initialState: { list: [], status: 'idle' } as ItemsState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchItems
      .addCase(fetchItems.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchItems.fulfilled, (state, action: PayloadAction<Item[]>) => {
        state.status = 'idle';
        state.list = action.payload;
      })
      .addCase(fetchItems.rejected, (state) => { state.status = 'failed'; })
      // addItem
      .addCase(addItem.fulfilled, (state, action: PayloadAction<Item>) => {
        state.list.push(action.payload);
      });
  },
});

export default itemsSlice.reducer;
