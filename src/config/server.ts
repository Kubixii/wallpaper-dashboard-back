import express, { Express, Request, Response } from "express";

import { ENDPOINTS } from "./endpoints";
import { Endpoint } from "../interfaces/endpoints.schema";
import { Socket } from "socket.io";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import http from "http";
import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "assets/icons/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

dotenv.config();
const port = process.env.PORT || 3000;
const logger = process.env.LOGGER || false;

const cors = require("cors");
export const app: Express = express();
app.use(express.json({ limit: "2mb" }));
app.use(cors());
app.use("/static", express.static("assets"));

const server = http.createServer(app);

app.post("");

ENDPOINTS?.forEach((endpoint) => {
  if (endpoint.isFileUpload)
    app[endpoint.method](
      endpoint.path,
      upload.fields([
        { name: "image", maxCount: 1 },
        { name: "data", maxCount: 1 },
      ]),
      endpoint.callback
    );
  else app[endpoint.method](endpoint.path, endpoint.callback);
});

server.listen(port, () => {
  console.log(ENDPOINTS);

  console.log(`[server]: Server is running at http://localhost:${port}`);
});
