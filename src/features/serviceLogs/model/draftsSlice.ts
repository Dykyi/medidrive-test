import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ServiceLog } from "./types";

interface ServiceDraftLogsState {
  draftLogs: ServiceLog[];
}

const initialState: ServiceDraftLogsState = {
  draftLogs: [],
};

const serviceDefatLogsSlice = createSlice({
  name: "serviceDraftLogs",
  initialState,
  reducers: {
    addDraftLog(state, action: PayloadAction<ServiceLog>) {
      state.draftLogs.push(action.payload);
    },
    updateDraftLog(state, action: PayloadAction<ServiceLog>) {
      const index = state.draftLogs.findIndex(
        (log) => log.id === action.payload.id
      );
      if (index !== -1) {
        state.draftLogs[index] = action.payload;
      }
    },
    deleteDraftLog(state, action: PayloadAction<string>) {
      state.draftLogs = state.draftLogs.filter(
        (log) => log.id !== action.payload
      );
    },
    clearDraftLogs(state) {
      state.draftLogs = [];
    },
  },
});

export const { addDraftLog, updateDraftLog, deleteDraftLog, clearDraftLogs } =
  serviceDefatLogsSlice.actions;

export default serviceDefatLogsSlice.reducer;
