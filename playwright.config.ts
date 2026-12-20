import { defineConfig } from "@playwright/test";

export default defineConfig({
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3142",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    colorScheme: "light",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3142",
    url: "http://127.0.0.1:3142",
    reuseExistingServer: true,
  },
});
