import { TextField, Button, MenuItem, Stack } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import dayjs from "dayjs";
import {
  serviceLogSchema,
  type ServiceLogFormValues,
} from "../schemas/createServiceLog";
import { useAutoSaveDraft } from "../hooks/useAutoSaveDraft";
import type { ServiceLog } from "../model/types";
import { useEffect } from "react";

interface Props {
  isDraft?: boolean;
  onSubmit: (data: ServiceLogFormValues) => void;
  defaultValues?: Partial<ServiceLogFormValues>;
  draft?: ServiceLog | null;
}

export const ServiceLogForm = ({
  onSubmit,
  defaultValues,
  isDraft,
  draft,
}: Props) => {
  const today = dayjs().format("YYYY-MM-DD");
  const tomorrow = dayjs().add(1, "day").format("YYYY-MM-DD");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ServiceLogFormValues>({
    resolver: yupResolver(serviceLogSchema),
    defaultValues: {
      startDate: today,
      endDate: tomorrow,
      type: "planned",
    },
  });

  useEffect(() => {
    if (draft) {
      const { ...formValues } = draft;

      reset(formValues);
      return;
    }

    if (defaultValues) {
      reset(defaultValues);
      return;
    }

    reset({
      startDate: today,
      endDate: tomorrow,
      type: "planned",
    });
  }, [draft, defaultValues, reset, today, tomorrow]);

  const values = watch();
  useAutoSaveDraft(values as ServiceLog);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} mt={2}>
        <TextField
          label="Provider ID"
          {...register("providerId")}
          error={!!errors.providerId}
          helperText={errors.providerId?.message}
        />

        <TextField
          label="Service Order"
          {...register("serviceOrder")}
          error={!!errors.serviceOrder}
          helperText={errors.serviceOrder?.message}
        />

        <TextField
          label="Car ID"
          {...register("carId")}
          error={!!errors.carId}
          helperText={errors.carId?.message}
        />

        <TextField
          type="number"
          label="Odometer (mi)"
          {...register("odometer")}
        />

        <TextField
          type="number"
          label="Engine Hours"
          {...register("engineHours")}
        />

        <TextField type="date" label="Start Date" {...register("startDate")} />
        <TextField type="date" label="End Date" {...register("endDate")} />
        <TextField select label="Type" {...register("type")}>
          <MenuItem value="planned">Planned</MenuItem>
          <MenuItem value="unplanned">Unplanned</MenuItem>
          <MenuItem value="emergency">Emergency</MenuItem>
        </TextField>

        <TextField
          multiline
          rows={3}
          label="Service Description"
          {...register("serviceDescription")}
        />

        <Button
          type="submit"
          color="info"
          variant={isDraft ? "outlined" : "contained"}
        >
          {defaultValues ? "Edit" : "Create"} {isDraft ? "Draft" : ""} Service
          Log
        </Button>
      </Stack>
    </form>
  );
};
