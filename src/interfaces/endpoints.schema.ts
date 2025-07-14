import { Request, Response } from "express";

export interface Endpoint{
    method:"get"|"post";
    path: string,
    callback (req: Request, res: Response)=>void
    isFileUpload?:boolean
}