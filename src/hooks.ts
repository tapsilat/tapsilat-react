import { useCallback, useContext, useEffect, useRef, useState } from "react";
import type {
  OrderCreateRequest,
  OrderCreateResponse,
  OrderStatusResponse,
  Order,
  PaginatedResponse,
  OrderRefundRequest,
  OrderRefundResponse,
  OrderPaymentDetail,
  OrderPaymentTermCreateDTO,
  PaymentTermResponse,
  OrderPaymentTermUpdateDTO,
  PaymentTermDeleteRequest,
  OrderTermRefundRequest,
  PaymentTermRefundResponse,
  PaymentTermTerminateRequest,
  OrderTerminateRequest,
  OrderTerminateResponse,
  SubscriptionCreateRequest,
  SubscriptionCreateResponse,
  SubscriptionGetRequest,
  SubscriptionDetail,
  SubscriptionCancelRequest,
  SubscriptionRedirectRequest,
  SubscriptionRedirectResponse,
  OrganizationSettings,
  TapsilatSDK,
  APIResponse,
} from "@tapsilat/tapsilat-js";

import { TapsilatContext, type TapsilatContextValue } from "./context";
import { OrderAccountingRequest, OrderPostAuthRequest } from "./types";
import { toError } from "./utils";

export const useTapsilat = (): TapsilatContextValue => {
  const context = useContext(TapsilatContext);

  if (!context) {
    throw new Error("useTapsilat must be used inside a <TapsilatProvider>.");
  }

  return context;
};

export const useTapsilatClient = () => useTapsilat().client;

interface AsyncResult<T> {
  data?: T;
  loading: boolean;
  error?: Error;
}

export interface UseTapsilatOrderResult {
  order: AsyncResult<OrderCreateResponse>;
  status: AsyncResult<OrderStatusResponse>;
  createOrder: (payload: OrderCreateRequest) => Promise<OrderCreateResponse>;
  fetchOrderStatus: (referenceId: string) => Promise<OrderStatusResponse>;
  fetchOrder: (referenceId: string) => Promise<Order>;
  listOrders: (params?: {
    page?: number;
    per_page?: number;
    start_date?: string;
    end_date?: string;
    status?: string;
    organization_id?: string;
    related_reference_id?: string;
  }) => Promise<PaginatedResponse<Order>>;
  cancelOrder: (referenceId: string) => Promise<Order>;
  refundOrder: (data: OrderRefundRequest) => Promise<OrderRefundResponse>;
  refundAllOrder: (referenceId: string) => Promise<OrderRefundResponse>;
  terminateOrder: (
    data: OrderTerminateRequest
  ) => Promise<OrderTerminateResponse>;
  fetchOrderPaymentDetails: (
    referenceId: string,
    conversationId?: string
  ) => Promise<OrderPaymentDetail[]>;
  fetchOrderTransactions: (referenceId: string) => Promise<any[]>;
  fetchOrderSubmerchants: (params?: {
    page?: number;
    per_page?: number;
  }) => Promise<any>;
  fetchCheckoutUrl: (referenceId: string) => Promise<string>;
  fetchOrderByConversationId: (conversationId: string) => Promise<Order>;
  manualCallback: (
    referenceId: string,
    conversationId?: string
  ) => Promise<any>;
  relatedUpdate: (
    referenceId: string,
    relatedReferenceId: string
  ) => Promise<any>;
  accountingOrder: (
    request: OrderAccountingRequest
  ) => Promise<APIResponse<unknown>>;
  postAuthOrder: (
    request: OrderPostAuthRequest
  ) => Promise<APIResponse<unknown>>;
  listSystemOrderStatuses: () => Promise<APIResponse<unknown>>;
}

export const useTapsilatOrder = (): UseTapsilatOrderResult => {
  const { client } = useTapsilat();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const [orderResult, setOrderResult] = useState<
    AsyncResult<OrderCreateResponse>
  >({ loading: false });
  const [statusResult, setStatusResult] = useState<
    AsyncResult<OrderStatusResponse>
  >({ loading: false });

  const createOrder = useCallback<UseTapsilatOrderResult["createOrder"]>(
    async (payload) => {
      setOrderResult({ loading: true });
      try {
        const response = await client.createOrder(payload);
        if (mountedRef.current) {
          setOrderResult({ loading: false, data: response });
        }
        return response;
      } catch (error) {
        const err = toError(error, "Failed to create Tapsilat order.");
        if (mountedRef.current) {
          setOrderResult({ loading: false, error: err });
        }
        throw err;
      }
    },
    [client]
  );

  const fetchOrderStatus = useCallback<
    UseTapsilatOrderResult["fetchOrderStatus"]
  >(
    async (referenceId) => {
      setStatusResult({ loading: true });
      try {
        const response = await client.getOrderStatus(referenceId);
        if (mountedRef.current) {
          setStatusResult({ loading: false, data: response });
        }
        return response;
      } catch (error) {
        const err = toError(error, "Failed to fetch Tapsilat order status.");
        if (mountedRef.current) {
          setStatusResult({ loading: false, error: err });
        }
        throw err;
      }
    },
    [client]
  );

  const fetchOrder = useCallback(
    async (referenceId: string) => {
      return client.getOrder(referenceId);
    },
    [client]
  );

  const listOrders = useCallback(
    async (params?: {
      page?: number;
      per_page?: number;
      start_date?: string;
      end_date?: string;
      status?: string;
      organization_id?: string;
      related_reference_id?: string;
    }) => {
      return client.getOrders(params);
    },
    [client]
  );

  const cancelOrder = useCallback(
    async (referenceId: string) => {
      return client.cancelOrder(referenceId);
    },
    [client]
  );

  const refundOrder = useCallback(
    async (data: OrderRefundRequest) => {
      return client.refundOrder(data);
    },
    [client]
  );

  const refundAllOrder = useCallback(
    async (referenceId: string) => {
      return client.refundAllOrder(referenceId);
    },
    [client]
  );

  const terminateOrder = useCallback(
    async (data: OrderTerminateRequest) => {
      return client.terminateOrder(data);
    },
    [client]
  );

  const fetchOrderPaymentDetails = useCallback(
    async (referenceId: string, conversationId?: string) => {
      return client.getOrderPaymentDetails(referenceId, conversationId);
    },
    [client]
  );

  const fetchOrderTransactions = useCallback(
    async (referenceId: string) => {
      return client.getOrderTransactions(referenceId);
    },
    [client]
  );

  const fetchOrderSubmerchants = useCallback(
    async (params?: { page?: number; per_page?: number }) => {
      return client.getOrderSubmerchants(params);
    },
    [client]
  );

  const fetchCheckoutUrl = useCallback(
    async (referenceId: string) => {
      return client.getCheckoutUrl(referenceId);
    },
    [client]
  );

  const fetchOrderByConversationId = useCallback(
    async (conversationId: string) => {
      return client.getOrderByConversationId(conversationId);
    },
    [client]
  );

  const manualCallback = useCallback(
    async (referenceId: string, conversationId?: string) => {
      return client.orderManualCallback(referenceId, conversationId);
    },
    [client]
  );

  const relatedUpdate = useCallback(
    async (referenceId: string, relatedReferenceId: string) => {
      return client.orderRelatedUpdate(referenceId, relatedReferenceId);
    },
    [client]
  );

  const accountingOrder = useCallback(
    async (request: OrderAccountingRequest) => {
      return client.orderAccounting(request);
    },
    [client]
  );

  const postAuthOrder = useCallback(
    async (request: OrderPostAuthRequest) => {
      return client.orderPostAuth(request);
    },
    [client]
  );

  const listSystemOrderStatuses = useCallback(async () => {
    return client.getSystemOrderStatuses();
  }, [client]);

  return {
    order: orderResult,
    status: statusResult,
    createOrder,
    fetchOrderStatus,
    fetchOrder,
    listOrders,
    cancelOrder,
    refundOrder,
    refundAllOrder,
    terminateOrder,
    fetchOrderPaymentDetails,
    fetchOrderTransactions,
    fetchOrderSubmerchants,
    fetchCheckoutUrl,
    fetchOrderByConversationId,
    manualCallback,
    relatedUpdate,
    accountingOrder,
    postAuthOrder,
    listSystemOrderStatuses,
  };
};

export interface UseTapsilatPaymentTermResult {
  createTerm: (data: OrderPaymentTermCreateDTO) => Promise<PaymentTermResponse>;
  updateTerm: (data: OrderPaymentTermUpdateDTO) => Promise<PaymentTermResponse>;
  deleteTerm: (data: PaymentTermDeleteRequest) => Promise<PaymentTermResponse>;
  refundTerm: (
    data: OrderTermRefundRequest
  ) => Promise<PaymentTermRefundResponse>;
  terminateTerm: (
    data: PaymentTermTerminateRequest
  ) => Promise<PaymentTermResponse>;
  fetchTerm: (termReferenceId: string) => Promise<any>;
}

export const useTapsilatPaymentTerm = (): UseTapsilatPaymentTermResult => {
  const { client } = useTapsilat();

  const createTerm = useCallback(
    async (data: OrderPaymentTermCreateDTO) => {
      return client.createOrderTerm(data);
    },
    [client]
  );

  const updateTerm = useCallback(
    async (data: OrderPaymentTermUpdateDTO) => {
      return client.updateOrderTerm(data);
    },
    [client]
  );

  const deleteTerm = useCallback(
    async (data: PaymentTermDeleteRequest) => {
      return client.deleteOrderTerm(data);
    },
    [client]
  );

  const refundTerm = useCallback(
    async (data: OrderTermRefundRequest) => {
      return client.refundOrderTerm(data);
    },
    [client]
  );

  const terminateTerm = useCallback(
    async (data: PaymentTermTerminateRequest) => {
      return client.terminateOrderTerm(data);
    },
    [client]
  );

  const fetchTerm = useCallback(
    async (termReferenceId: string) => {
      return client.getOrderTerm(termReferenceId);
    },
    [client]
  );

  return {
    createTerm,
    updateTerm,
    deleteTerm,
    refundTerm,
    terminateTerm,
    fetchTerm,
  };
};

export interface UseTapsilatSubscriptionResult {
  createSubscription: (
    request: SubscriptionCreateRequest
  ) => Promise<SubscriptionCreateResponse>;
  fetchSubscription: (
    request: SubscriptionGetRequest
  ) => Promise<SubscriptionDetail>;
  listSubscriptions: (params?: {
    page?: number;
    per_page?: number;
  }) => Promise<PaginatedResponse<any>>;
  cancelSubscription: (request: SubscriptionCancelRequest) => Promise<any>;
  redirectSubscription: (
    request: SubscriptionRedirectRequest
  ) => Promise<SubscriptionRedirectResponse>;
}

export const useTapsilatSubscription = (): UseTapsilatSubscriptionResult => {
  const { client } = useTapsilat();

  const createSubscription = useCallback(
    async (request: SubscriptionCreateRequest) => {
      return client.createSubscription(request);
    },
    [client]
  );

  const fetchSubscription = useCallback(
    async (request: SubscriptionGetRequest) => {
      return client.getSubscription(request);
    },
    [client]
  );

  const listSubscriptions = useCallback(
    async (params?: { page?: number; per_page?: number }) => {
      return client.listSubscriptions(params);
    },
    [client]
  );

  const cancelSubscription = useCallback(
    async (request: SubscriptionCancelRequest) => {
      return client.cancelSubscription(request);
    },
    [client]
  );

  const redirectSubscription = useCallback(
    async (request: SubscriptionRedirectRequest) => {
      return client.redirectSubscription(request);
    },
    [client]
  );

  return {
    createSubscription,
    fetchSubscription,
    listSubscriptions,
    cancelSubscription,
    redirectSubscription,
  };
};

export interface UseTapsilatOrganizationResult {
  fetchSettings: () => Promise<OrganizationSettings>;
}

export const useTapsilatOrganization = (): UseTapsilatOrganizationResult => {
  const { client } = useTapsilat();

  const fetchSettings = useCallback(async () => {
    return client.getOrganizationSettings();
  }, [client]);

  return {
    fetchSettings,
  };
};

export interface WebhookVerificationInput {
  payload: string;
  signature: string;
  secret: string;
}

export interface UseTapsilatWebhookResult {
  verifyWebhook: (input: WebhookVerificationInput) => Promise<boolean>;
  lastVerification?: {
    isValid: boolean;
    payload: WebhookVerificationInput;
  };
  error?: Error;
}

export const useTapsilatWebhook = (): UseTapsilatWebhookResult => {
  const { client } = useTapsilat();
  const [verification, setVerification] =
    useState<UseTapsilatWebhookResult["lastVerification"]>();
  const [error, setError] = useState<Error>();

  const verifyWebhook = useCallback<UseTapsilatWebhookResult["verifyWebhook"]>(
    async (input) => {
      try {
        if (typeof client.verifyWebhook !== "function") {
          throw new Error(
            "verifyWebhook is unavailable in the installed @tapsilat/tapsilat-js version."
          );
        }

        const isValid = await client.verifyWebhook(
          input.payload,
          input.signature,
          input.secret
        );
        setVerification({ isValid: Boolean(isValid), payload: input });
        setError(undefined);
        return Boolean(isValid);
      } catch (err) {
        const errorObject = toError(
          err,
          "Failed to verify Tapsilat webhook payload."
        );
        setError(errorObject);
        throw errorObject;
      }
    },
    [client]
  );

  return { verifyWebhook, lastVerification: verification, error };
};

type HealthCheckResult = Awaited<ReturnType<TapsilatSDK["healthCheck"]>>;

export interface UseTapsilatHealthResult {
  checkHealth: () => Promise<HealthCheckResult>;
  result?: HealthCheckResult;
  loading: boolean;
  error?: Error;
}

export const useTapsilatHealth = (): UseTapsilatHealthResult => {
  const { client } = useTapsilat();
  const [result, setResult] = useState<UseTapsilatHealthResult["result"]>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error>();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const checkHealth = useCallback(async () => {
    if (mountedRef.current) {
      setLoading(true);
    }
    try {
      if (typeof client.healthCheck !== "function") {
        throw new Error(
          "healthCheck is unavailable in the installed @tapsilat/tapsilat-js version."
        );
      }

      const response = await client.healthCheck();
      if (mountedRef.current) {
        setResult(response);
        setError(undefined);
      }
      return response;
    } catch (err) {
      const errorObject = toError(err, "Failed to call Tapsilat health check.");
      if (mountedRef.current) {
        setError(errorObject);
      }
      throw errorObject;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [client]);

  return { checkHealth, result, loading, error };
};
