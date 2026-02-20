import { combineReducers } from "@reduxjs/toolkit";
import serviceLogsReducer from "@/features/serviceLogs/model/serviceLogsSlice";
import draftsReducer from "@/features/serviceLogs/model/draftsSlice";
import filtersReducer from "@/features/serviceLogs/model/filtersSlice";

export const rootReducer = combineReducers({
  serviceLogs: serviceLogsReducer,
  serviceDraftLogs: draftsReducer,
  filters: filtersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
