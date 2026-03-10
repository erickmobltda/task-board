import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_APP_TITLE: z.string().optional().default("Task Board"),
  },
  runtimeEnv: import.meta.env,
});
