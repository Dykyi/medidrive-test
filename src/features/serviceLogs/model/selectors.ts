import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/rootReducer";
import dayjs from "dayjs";
import type { ServiceLog } from "./types";

export const selectLogs = (state: RootState) => state.serviceLogs.logs;
export const selectDraft = (state: RootState) =>
  state.serviceDraftLogs.draftLogs;

export const selectFilters = (state: RootState) => state.filters;

const filterLogs = (
  logs: ServiceLog[],
  filters: RootState["filters"]
): ServiceLog[] => {
  return logs.filter((log) => {
    const matchesSearch =
      log.providerId.includes(filters.search) ||
      log.serviceOrder.includes(filters.search);

    const matchesType = filters.type ? log.type === filters.type : true;

    const matchesStart = filters.startDate
      ? dayjs(log.startDate).isSame(filters.startDate) ||
        dayjs(log.startDate).isAfter(filters.startDate)
      : true;

    const matchesEnd = filters.endDate
      ? dayjs(log.startDate).isSame(filters.endDate) ||
        dayjs(log.startDate).isBefore(filters.endDate)
      : true;

    return matchesSearch && matchesType && matchesStart && matchesEnd;
  });
};

export const selectFilteredLogs = createSelector(
  [selectLogs, selectFilters],
  (logs, filters) => filterLogs(logs, filters)
);

export const selectFilteredDraftLogs = createSelector(
  [selectDraft, selectFilters],
  (logs, filters) => filterLogs(logs, filters)
);
