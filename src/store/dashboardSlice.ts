import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { dashboardData } from '../data/dashboardData';
import type { Category } from '../data/dashboardData';

interface DashboardState {
  categories: Category[];
  // Global "Search anything..." query from the top bar.
  search: string;
}

const initialState: DashboardState = {
  // Deep clone so the seed JSON is never mutated.
  categories: structuredClone(dashboardData.categories),
  search: '',
};

const findCategory = (state: DashboardState, categoryId: string) =>
  state.categories.find((c) => c.id === categoryId);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    // Remove a widget from a category (the cross icon on a card).
    removeWidget(
      state,
      action: PayloadAction<{ categoryId: string; widgetId: string }>
    ) {
      const category = findCategory(state, action.payload.categoryId);
      if (!category) return;
      category.activeIds = category.activeIds.filter(
        (id) => id !== action.payload.widgetId
      );
    },

    // Save everything edited in the side panel, once the user confirms.
    saveCategories(state, action: PayloadAction<Category[]>) {
      state.categories = action.payload;
    },

    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
  },
});

export const { removeWidget, saveCategories, setSearch } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
