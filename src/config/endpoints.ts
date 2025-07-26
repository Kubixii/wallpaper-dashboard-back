import multer, { Multer } from "multer";
import { Endpoint } from "../interfaces/endpoints.schema";
import { generateUUID } from "../utils/generateUUID";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "assets/icons/");
  },
  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() + "-" + `${generateUUID()}.${file.originalname.split(".")[1]}`
    );
  },
});

export const upload: Multer = multer({ storage: storage });

export const ENDPOINTS: Endpoint[] = [];

export function defineEndpoint(endpoint: Endpoint): void {
  ENDPOINTS.push(endpoint);
}
