import express, { Express } from "express";

import { ENDPOINTS } from "./endpoints";
import dotenv from "dotenv";
import http from "http";

dotenv.config();
const port = process.env.PORT || 3000;
const logger = process.env.LOGGER || false;

const cors = require("cors");
export const app: Express = express();
app.use(express.json({ limit: "2mb" }));
app.use(cors());
app.use("/static", express.static("assets"));

const server = http.createServer(app);

ENDPOINTS?.forEach((endpoint) => {
  if (endpoint.type === "file") {
    app[endpoint.method](
      endpoint.path,
      endpoint.fileUploadMiddleware,
      endpoint.callback
    );
  }
  if (endpoint.type === "default") {
    app[endpoint.method](endpoint.path, endpoint.callback);
  }
});

server.listen(port, () => {
  console.log(ENDPOINTS);

  console.log(`[server]: Server is running at http://localhost:${port}`);
});
