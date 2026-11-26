
import type { GuestCheckDTO } from "../../guest-checks/dtos/guest-check.dto";
import type { ProductDTO } from "../../products/dtos/product.dto";

export type OrderStatus =
  | "NEW"
  | "PREPARING"
  | "READY"
  | "DELIVERY";

export interface OrderItemDTO {
  id: string;
  product?: ProductDTO;
  quantity: number;
  price: number | string;
  subtotal: number | string;
}

export interface OrderDTO {
  id: string;
  createdAt: string;
  guestCheck?: GuestCheckDTO;
  total: number | string;
  status: OrderStatus;
  items?: OrderItemDTO[];
}

export interface CreateOrderItemDTO {
  productId: string;
  quantity: number;
}

export interface CreateOrderDTO {
  spotId: string;
  items: CreateOrderItemDTO[];
}

export interface UpdateOrderStatusDTO {
  status: OrderStatus;
}
