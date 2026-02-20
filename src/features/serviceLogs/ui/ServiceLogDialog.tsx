import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { addLog } from "../model/serviceLogsSlice";
import { addDraftLog, deleteDraftLog } from "../model/draftsSlice";
import { v4 as uuid } from "uuid";
import dayjs from "dayjs";
import { ServiceLogForm } from "./ServiceLogForm";
import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  isDraft?: boolean;
}

export const CreateServiceLogDialog = ({ open, onClose, isDraft }: Props) => {
  const dispatch = useAppDispatch();
  const draftLogs = useAppSelector((state) => state.serviceDraftLogs.draftLogs);

  const existingDraft = draftLogs.at(-1);

  useEffect(() => {
    if (!open) return;

    if (!existingDraft) {
      dispatch(
        addDraftLog({
          id: uuid(),
          providerId: "",
          serviceOrder: "",
          carId: "",
          odometer: 0,
          engineHours: 0,
          startDate: dayjs().format("YYYY-MM-DD"),
          endDate: dayjs().add(1, "day").format("YYYY-MM-DD"),
          type: "planned",
          serviceDescription: "",
          createdAt: dayjs().toISOString(),
        })
      );
    }
  }, [open]);

  const handleSubmit = (data: any) => {
    const log = {
      ...data,
      id: uuid(),
      createdAt: dayjs().toISOString(),
    };

    dispatch(isDraft ? addDraftLog(log) : addLog(log));

    dispatch(deleteDraftLog(data.id));
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{isDraft ? "Draft" : "Create"} Service Log</DialogTitle>
      <DialogContent>
        <ServiceLogForm
          draft={existingDraft}
          isDraft={isDraft}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};
