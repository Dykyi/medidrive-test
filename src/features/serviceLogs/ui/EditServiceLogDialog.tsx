import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { ServiceLogForm } from "./ServiceLogForm";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { updateLog } from "../model/serviceLogsSlice";
import { selectDraft, selectLogs } from "../model/selectors";
import { updateDraftLog } from "../model/draftsSlice";

interface Props {
  logId: string | null;
  onClose: () => void;
  isDraft?: boolean;
}

export const EditServiceLogDialog = ({ logId, onClose, isDraft }: Props) => {
  const dispatch = useAppDispatch();
  const logs = useAppSelector(isDraft ? selectDraft : selectLogs);

  const log = logs.find((l) => l.id === logId);

  if (!log) return null;

  const handleSubmit = (data: any) => {
    const logData = {
      ...log,
      ...data,
    };

    dispatch(isDraft ? updateDraftLog(logData) : updateLog(logData));

    onClose();
  };

  return (
    <Dialog open={!!logId} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Edit {isDraft ? "Draft" : ""} Service Log</DialogTitle>
      <DialogContent>
        <ServiceLogForm
          isDraft={isDraft}
          defaultValues={log}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};
