import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { dashboardData } from '../data/dashboardData';
import type { Category, Widget } from '../data/dashboardData';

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
    // Add a brand-new widget (name + text) to a category and show it.
    addWidget: {
      reducer(
        state,
        action: PayloadAction<{ categoryId: string; widget: Widget }>
      ) {
        const category = findCategory(state, action.payload.categoryId);
        if (!category) return;
        category.widgets.push(action.payload.widget);
        category.activeIds.push(action.payload.widget.id);
      },
      prepare(categoryId: string, name: string, text: string) {
        return {
          payload: {
            categoryId,
            widget: {
              id: nanoid(),
              name: name.trim(),
              text: text.trim(),
              type: 'text' as const,
            },
          },
        };
      },
    },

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

    // Checkbox in the side panel: show or hide a known widget.
    toggleWidget(
      state,
      action: PayloadAction<{ categoryId: string; widgetId: string }>
    ) {
      const category = findCategory(state, action.payload.categoryId);
      if (!category) return;
      const { widgetId } = action.payload;
      category.activeIds = category.activeIds.includes(widgetId)
        ? category.activeIds.filter((id) => id !== widgetId)
        : [...category.activeIds, widgetId];
    },

    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
  },
});

export const { addWidget, removeWidget, toggleWidget, setSearch } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
