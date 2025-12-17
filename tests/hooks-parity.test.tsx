import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  TapsilatProvider,
  useTapsilatOrder,
  useTapsilatPaymentTerm,
  useTapsilatSubscription,
  useTapsilatOrganization,
  useTapsilatHealth,
  useTapsilatWebhook,
} from '../src';
import { TapsilatSDK } from '@tapsilat/tapsilat-js';

// Mock TapsilatSDK
vi.mock('@tapsilat/tapsilat-js', async () => {
  const actual = await vi.importActual('@tapsilat/tapsilat-js');
  return {
    ...actual,
    TapsilatSDK: class {
      constructor() {}
      createOrder = vi.fn().mockResolvedValue({ order_id: 'test-order-id' });
      getOrder = vi.fn().mockResolvedValue({ order_id: 'test-order-id' });
      getOrders = vi.fn().mockResolvedValue({ data: [] });
      cancelOrder = vi.fn().mockResolvedValue({ order_id: 'test-order-id' });
      refundOrder = vi.fn().mockResolvedValue({ refundId: 'test-refund-id' });
      refundAllOrder = vi.fn().mockResolvedValue({ refundId: 'test-refund-id' });
      terminateOrder = vi.fn().mockResolvedValue({ reference_id: 'test-ref-id' });
      getOrderPaymentDetails = vi.fn().mockResolvedValue([]);
      getOrderTransactions = vi.fn().mockResolvedValue([]);
      getOrderSubmerchants = vi.fn().mockResolvedValue({});
      getCheckoutUrl = vi.fn().mockResolvedValue('https://checkout.url');
      getOrderByConversationId = vi.fn().mockResolvedValue({ order_id: 'test-order-id' });
      orderManualCallback = vi.fn().mockResolvedValue({});
      orderRelatedUpdate = vi.fn().mockResolvedValue({});
      orderAccounting = vi.fn().mockResolvedValue({});
      orderPostAuth = vi.fn().mockResolvedValue({});
      getSystemOrderStatuses = vi.fn().mockResolvedValue({});
      createOrderTerm = vi.fn().mockResolvedValue({ term_reference_id: 'term-ref' });
      updateOrderTerm = vi.fn().mockResolvedValue({ term_reference_id: 'term-ref' });
      deleteOrderTerm = vi.fn().mockResolvedValue({ term_reference_id: 'term-ref' });
      refundOrderTerm = vi.fn().mockResolvedValue({ refund_id: 'refund-id' });
      terminateOrderTerm = vi.fn().mockResolvedValue({ term_reference_id: 'term-ref' });
      getOrderTerm = vi.fn().mockResolvedValue({ term_reference_id: 'term-ref' });
      createSubscription = vi.fn().mockResolvedValue({ reference_id: 'sub-ref' });
      getSubscription = vi.fn().mockResolvedValue({ external_reference_id: 'sub-ref' });
      listSubscriptions = vi.fn().mockResolvedValue({ data: [] });
      cancelSubscription = vi.fn().mockResolvedValue({});
      redirectSubscription = vi.fn().mockResolvedValue({ url: 'https://redirect.url' });
      getOrganizationSettings = vi.fn().mockResolvedValue({ ttl: 100 });
      healthCheck = vi.fn().mockResolvedValue({ status: 'ok', timestamp: '2023-01-01' });
      verifyWebhook = vi.fn().mockResolvedValue(true);
    },
  };
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <TapsilatProvider config={{ bearerToken: 'test-token' }}>
    {children}
  </TapsilatProvider>
);

describe('Hooks Parity', () => {
  it('useTapsilatOrder hooks should be defined', () => {
    const { result } = renderHook(() => useTapsilatOrder(), { wrapper });
    expect(result.current.createOrder).toBeDefined();
    expect(result.current.fetchOrder).toBeDefined();
    expect(result.current.listOrders).toBeDefined();
    expect(result.current.cancelOrder).toBeDefined();
    expect(result.current.refundOrder).toBeDefined();
    expect(result.current.refundAllOrder).toBeDefined();
    expect(result.current.terminateOrder).toBeDefined();
    expect(result.current.fetchOrderPaymentDetails).toBeDefined();
    expect(result.current.fetchOrderTransactions).toBeDefined();
    expect(result.current.fetchOrderSubmerchants).toBeDefined();
    expect(result.current.fetchCheckoutUrl).toBeDefined();
    expect(result.current.fetchOrderByConversationId).toBeDefined();
    expect(result.current.manualCallback).toBeDefined();
    expect(result.current.relatedUpdate).toBeDefined();
    expect(result.current.accountingOrder).toBeDefined();
    expect(result.current.postAuthOrder).toBeDefined();
    expect(result.current.listSystemOrderStatuses).toBeDefined();
  });

  it('useTapsilatPaymentTerm hooks should be defined', () => {
    const { result } = renderHook(() => useTapsilatPaymentTerm(), { wrapper });
    expect(result.current.createTerm).toBeDefined();
    expect(result.current.updateTerm).toBeDefined();
    expect(result.current.deleteTerm).toBeDefined();
    expect(result.current.refundTerm).toBeDefined();
    expect(result.current.terminateTerm).toBeDefined();
    expect(result.current.fetchTerm).toBeDefined();
  });

  it('useTapsilatSubscription hooks should be defined', () => {
    const { result } = renderHook(() => useTapsilatSubscription(), { wrapper });
    expect(result.current.createSubscription).toBeDefined();
    expect(result.current.fetchSubscription).toBeDefined();
    expect(result.current.listSubscriptions).toBeDefined();
    expect(result.current.cancelSubscription).toBeDefined();
    expect(result.current.redirectSubscription).toBeDefined();
  });

  it('useTapsilatOrganization hooks should be defined', () => {
    const { result } = renderHook(() => useTapsilatOrganization(), { wrapper });
    expect(result.current.fetchSettings).toBeDefined();
  });

  it('useTapsilatHealth hooks should be defined', () => {
    const { result } = renderHook(() => useTapsilatHealth(), { wrapper });
    expect(result.current.checkHealth).toBeDefined();
  });

  it('useTapsilatWebhook hooks should be defined', () => {
    const { result } = renderHook(() => useTapsilatWebhook(), { wrapper });
    expect(result.current.verifyWebhook).toBeDefined();
  });

  it('should call underlying SDK methods', async () => {
    const { result } = renderHook(() => useTapsilatOrder(), { wrapper });
    
    await waitFor(async () => {
        const order = await result.current.fetchOrder('ref-id');
        expect(order).toBeDefined();
    });
  });
});
