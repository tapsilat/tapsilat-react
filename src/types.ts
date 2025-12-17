export interface OrderAccountingRequest {
  order_reference_id: string;
}

export interface OrderPostAuthRequest {
  amount: number;
  reference_id: string;
}
