import { Request, RequestHandler, Response } from "express";

export type Endpoint = EndpointDefault | EndpointFile;

interface EndpointCommon {
  type: string;
  method: "get" | "post";
  path: string;
  callback: (req: Request, res: Response) => void;
}

interface EndpointDefault extends EndpointCommon {
  type: "default";
}

interface EndpointFile extends EndpointCommon {
  type: "file";
  fileUploadMiddleware: RequestHandler;
}
