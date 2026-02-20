import { useEffect } from "react";
import debounce from "lodash.debounce";
import { useAppDispatch } from "@/app/hooks";
import { updateDraftLog } from "../model/draftsSlice";
import type { ServiceLog } from "../model/types";

export const useAutoSaveDraft = (values: ServiceLog) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handler = debounce(() => {
      dispatch(
        updateDraftLog({
          ...values,
        })
      );
    }, 500);

    handler();

    return () => handler.cancel();
  }, [values, dispatch]);
};
