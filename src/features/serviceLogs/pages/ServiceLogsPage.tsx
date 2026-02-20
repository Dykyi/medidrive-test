import { Button, Container, Stack, Tab, Tabs, Typography } from "@mui/material";
import { useState } from "react";
import { CreateServiceLogDialog } from "../ui/ServiceLogDialog";
import { ServiceLogsTable } from "../ui/ServiceLogsTable";
import { ServiceLogsFilters } from "../ui/ServiceLogsFilters";
import { ServiceDraftLogsTable } from "../ui/ServiceDraftLogsTable";

export const ServiceLogsPage = () => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<"draft" | "new" | null>(null);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4">MediDrive - Service Logs</Typography>
        <Stack flexDirection="row" gap={2} justifyContent="space-between">
          <ServiceLogsFilters />
          <Stack flexDirection="row" gap={2}>
            <Button
              size="small"
              variant="contained"
              onClick={() => setOpen("new")}
            >
              Create Service Log
            </Button>
            <Button
              size="small"
              variant="outlined"
              color="secondary"
              onClick={() => setOpen("draft")}
            >
              Create Draft
            </Button>
          </Stack>
        </Stack>
        <Tabs value={tab} onChange={(_, tab) => setTab(tab)}>
          <Tab label="Service Logs" value={0} />
          <Tab label="Draft Logs" value={1} />
        </Tabs>
        {tab === 0 && <ServiceLogsTable />}
        {tab === 1 && <ServiceDraftLogsTable />}

        <CreateServiceLogDialog
          isDraft={open === "draft"}
          open={open !== null}
          onClose={() => setOpen(null)}
        />
      </Stack>
    </Container>
  );
};
