import { Stack, TextField, MenuItem, Button } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  setSearch,
  setType,
  setDateRange,
  clearFilters,
} from "../model/filtersSlice";
import { selectFilters } from "../model/selectors";

export const ServiceLogsFilters = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <TextField
        label="Search"
        size="small"
        value={filters.search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <TextField
        select
        label="Type"
        size="small"
        value={filters.type || ""}
        onChange={(e) =>
          dispatch(
            setType(e.target.value ? (e.target.value as any) : undefined)
          )
        }
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="planned">Planned</MenuItem>
        <MenuItem value="unplanned">Unplanned</MenuItem>
        <MenuItem value="emergency">Emergency</MenuItem>
      </TextField>

      <TextField
        type="date"
        size="small"
        label="Start From"
        InputLabelProps={{ shrink: true }}
        value={filters.startDate || ""}
        onChange={(e) =>
          dispatch(
            setDateRange({
              startDate: e.target.value || undefined,
              endDate: filters.endDate,
            })
          )
        }
      />

      <TextField
        type="date"
        size="small"
        label="Start To"
        InputLabelProps={{ shrink: true }}
        value={filters.endDate || ""}
        onChange={(e) =>
          dispatch(
            setDateRange({
              startDate: filters.startDate,
              endDate: e.target.value || undefined,
            })
          )
        }
      />

      <Button onClick={() => dispatch(clearFilters())}>Clear</Button>
    </Stack>
  );
};
