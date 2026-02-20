import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ServiceLog } from "./types";

interface ServiceLogsState {
  logs: ServiceLog[];
}

const initialState: ServiceLogsState = {
  logs: [],
};

const serviceLogsSlice = createSlice({
  name: "serviceLogs",
  initialState,
  reducers: {
    addLog(state, action: PayloadAction<ServiceLog>) {
      state.logs.push(action.payload);
    },
    updateLog(state, action: PayloadAction<ServiceLog>) {
      const index = state.logs.findIndex((log) => log.id === action.payload.id);
      if (index !== -1) {
        state.logs[index] = action.payload;
      }
    },
    deleteLog(state, action: PayloadAction<string>) {
      state.logs = state.logs.filter((log) => log.id !== action.payload);
    },
    clearLogs(state) {
      state.logs = [];
    },
  },
});

export const { addLog, updateLog, deleteLog, clearLogs } =
  serviceLogsSlice.actions;

export default serviceLogsSlice.reducer;
