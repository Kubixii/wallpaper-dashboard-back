import { Endpoint } from "../interfaces/endpoints.schema";
import { app } from "./server";

export const ENDPOINTS: Endpoint[] = [];

export function defineEndpoint(endpoint: Endpoint): void {
  ENDPOINTS.push(endpoint);
}
