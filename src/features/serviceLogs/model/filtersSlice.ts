import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ServiceType } from "./types";

interface FiltersState {
  search: string;
  startDate?: string;
  endDate?: string;
  type?: ServiceType;
}

const initialState: FiltersState = {
  search: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setDateRange(
      state,
      action: PayloadAction<{ startDate?: string; endDate?: string }>
    ) {
      state.startDate = action.payload.startDate;
      state.endDate = action.payload.endDate;
    },
    setType(state, action: PayloadAction<ServiceType | undefined>) {
      state.type = action.payload;
    },
    clearFilters(state) {
      state.search = "";
      state.startDate = undefined;
      state.endDate = undefined;
      state.type = undefined;
    },
  },
});

export const { setSearch, setDateRange, setType, clearFilters } =
  filtersSlice.actions;

export default filtersSlice.reducer;
