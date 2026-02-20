import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Chip,
  Typography,
  TableContainer,
  Stack,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import EditIcon from "@mui/icons-material/Edit";
import { useState } from "react";
import { selectFilteredDraftLogs } from "../model/selectors";
import { EditServiceLogDialog } from "./EditServiceLogDialog";
import { clearDraftLogs, deleteDraftLog } from "../model/draftsSlice";

export const ServiceDraftLogsTable = () => {
  const logs = useAppSelector(selectFilteredDraftLogs);
  const dispatch = useAppDispatch();

  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  const onClearAllDrafts = () => {
    if (
      confirm(
        "Are you sure you want to delete all draft service logs? This action cannot be undone."
      )
    ) {
      dispatch(clearDraftLogs());
    }
  };

  if (!logs.length) {
    return <Typography variant="body1">No service logs yet.</Typography>;
  }

  return (
    <>
      <Stack alignSelf="flex-end">
        <Button onClick={onClearAllDrafts}>Clear All Drafts</Button>
      </Stack>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Provider</TableCell>
              <TableCell>Service Order</TableCell>
              <TableCell>Car</TableCell>
              <TableCell>Odometer</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Start</TableCell>
              <TableCell>End</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{log.providerId}</TableCell>
                <TableCell>{log.serviceOrder}</TableCell>
                <TableCell>{log.carId}</TableCell>
                <TableCell>{log.odometer}</TableCell>
                <TableCell>
                  <Chip
                    label={log.type}
                    color={
                      log.type === "planned"
                        ? "primary"
                        : log.type === "unplanned"
                        ? "warning"
                        : "error"
                    }
                    size="small"
                  />
                </TableCell>
                <TableCell>{log.startDate}</TableCell>
                <TableCell>{log.endDate}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => setSelectedLogId(log.id)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => dispatch(deleteDraftLog(log.id))}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <EditServiceLogDialog
          logId={selectedLogId}
          onClose={() => setSelectedLogId(null)}
          isDraft
        />
      </TableContainer>
    </>
  );
};
