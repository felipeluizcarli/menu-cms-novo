
import type { SpotDTO } from "../../spots/dtos/spot.dto";
import type { OrderDTO } from "../../orders/dtos/order.dto";

export type GuestCheckStatus = "OPENED" | "CLOSED";

export interface GuestCheckDTO {
  id: string;
  createdAt: string;
  status: GuestCheckStatus;
  spot?: SpotDTO;
  orders?: OrderDTO[];
}

export interface CreateGuestCheckDTO {
  spotId: string;
}
