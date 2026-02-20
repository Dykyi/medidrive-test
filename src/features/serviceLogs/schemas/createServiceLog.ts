import * as yup from "yup";
import type { ServiceType } from "../model/types";

export const serviceLogSchema = yup.object({
  providerId: yup.string().required("Provider is required"),
  serviceOrder: yup.string().required("Service order is required"),
  carId: yup.string().required("Car ID is required"),
  odometer: yup.number().required().positive(),
  engineHours: yup.number().required().positive(),
  startDate: yup.string().required(),
  endDate: yup.string().required(),
  type: yup
    .mixed<ServiceType>()
    .oneOf(["planned", "unplanned", "emergency"])
    .required(),
  serviceDescription: yup.string().required(),
});

export type ServiceLogFormValues = yup.InferType<typeof serviceLogSchema>;
