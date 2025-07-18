import { Endpoint } from "../interfaces/endpoints.schema";

export const ENDPOINTS: Endpoint[] = [];

export function defineEndpoint(endpoint: Endpoint): void {
  ENDPOINTS.push(endpoint);
}
