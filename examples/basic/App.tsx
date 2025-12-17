import React, { useState } from 'react';
import {
  TapsilatProvider,
  useTapsilatOrder,
  useTapsilatPaymentTerm,
  useTapsilatSubscription,
  useTapsilatOrganization,
  useTapsilatHealth,
} from '../../src';

// --- Tab Components ---

const OrdersTab = () => {
  const { listOrders, createOrder, listSystemOrderStatuses, accountingOrder, postAuthOrder } = useTapsilatOrder();
  const [output, setOutput] = useState('');

  const handleListOrders = async () => {
    try {
      const res = await listOrders({ page: 1, per_page: 5 });
      setOutput(JSON.stringify(res, null, 2));
    } catch (e) {
      setOutput((e as Error).message);
    }
  };

  const handleCreateOrder = async () => {
    try {
      // Minimal example payload - assumes you have valid data types or use 'any' for demo
      const res = await createOrder({
        amount: 100,
        currency: 'TRY',
        locale: 'tr',
        buyer: {
          name: 'John',
          surname: 'Doe',
          email: 'john@example.com',
          identity_number: '11111111111',
          registration_address: 'Test Address',
          city: 'Istanbul',
          country: 'Turkey'
        },
        billing_address: {
          contact_name: 'John Doe',
          address: 'Test Address',
          city: 'Istanbul',
          country: 'Turkey',
          zip_code: '34000',
        },
        basket_items: [
            {
                id: 'item1',
                name: 'Test Item',
                category1: 'Test',
                item_type: 'PHYSICAL',
                price: 100,
                quantity: 1
            }
        ],
      } as any);
      setOutput(JSON.stringify(res, null, 2));
    } catch (e) {
      setOutput((e as Error).message);
    }
  };

  const handleListStatuses = async () => {
    try {
      const res = await listSystemOrderStatuses();
      setOutput(JSON.stringify(res, null, 2));
    } catch (e) {
        setOutput((e as Error).message);
    }
  };

  const handleAccounting = async () => {
      // Demo reference ID
      try {
          const res = await accountingOrder({ order_reference_id: 'REF-123' });
          setOutput(JSON.stringify(res, null, 2));
      } catch (e) {
          setOutput((e as Error).message);
      }
  };

  const handlePostAuth = async () => {
      // Demo reference ID
      try {
          const res = await postAuthOrder({ reference_id: 'REF-123', amount: 50 });
          setOutput(JSON.stringify(res, null, 2));
      } catch (e) {
          setOutput((e as Error).message);
      }
  };

  return (
    <div>
      <h3>Orders</h3>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={handleListOrders}>List Orders</button>
        <button onClick={handleCreateOrder}>Create Order</button>
        <button onClick={handleListStatuses}>System Statuses</button>
        <button onClick={handleAccounting}>Accounting (Mock)</button>
        <button onClick={handlePostAuth}>Post Auth (Mock)</button>
      </div>
      <pre style={{ marginTop: 10, background: '#eee', padding: 10 }}>{output}</pre>
    </div>
  );
};

const PaymentTermsTab = () => {
    const { createTerm, fetchTerm } = useTapsilatPaymentTerm();
    const [output, setOutput] = useState('');

    const handleCreateTerm = async () => {
        try {
            // Mock data
            const res = await createTerm({
                order_id: 'ORDER-123',
                term_reference_id: 'TERM-1',
                amount: 50,
                due_date: '2025-01-01',
                term_sequence: 1,
                required: true,
                status: 'pending'
            });
            setOutput(JSON.stringify(res, null, 2));
        } catch (e) {
            setOutput((e as Error).message);
        }
    };

    return (
        <div>
            <h3>Payment Terms</h3>
            <button onClick={handleCreateTerm}>Create Term (Mock)</button>
            <pre style={{ marginTop: 10, background: '#eee', padding: 10 }}>{output}</pre>
        </div>
    );
};

const SubscriptionsTab = () => {
    const { listSubscriptions, createSubscription } = useTapsilatSubscription();
    const [output, setOutput] = useState('');

    const handleList = async () => {
        try {
            const res = await listSubscriptions();
            setOutput(JSON.stringify(res, null, 2));
        } catch (e) {
            setOutput((e as Error).message);
        }
    };

    return (
        <div>
            <h3>Subscriptions</h3>
            <button onClick={handleList}>List Subscriptions</button>
            <pre style={{ marginTop: 10, background: '#eee', padding: 10 }}>{output}</pre>
        </div>
    );
};

const OthersTab = () => {
    const { fetchSettings } = useTapsilatOrganization();
    const { checkHealth } = useTapsilatHealth();
    const [output, setOutput] = useState('');

    return (
        <div>
            <h3>Organization & Health</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={async () => setOutput(JSON.stringify(await fetchSettings(), null, 2))}>
                    Org Settings
                </button>
                <button onClick={async () => setOutput(JSON.stringify(await checkHealth(), null, 2))}>
                    Check Health
                </button>
            </div>
            <pre style={{ marginTop: 10, background: '#eee', padding: 10 }}>{output}</pre>
        </div>
    );
};

// --- Main App ---

export const App = () => {
  const [token, setToken] = useState('');
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Tapsilat React SDK Example</h1>
      
      <div style={{ marginBottom: 20 }}>
        <label>
          Bearer Token: 
          <input 
            value={token} 
            onChange={e => setToken(e.target.value)} 
            placeholder="Enter your API token" 
            style={{ marginLeft: 10, padding: 5, width: 300 }}
          />
        </label>
      </div>

      {token ? (
        <TapsilatProvider config={{ bearerToken: token, baseURL: 'https://panel.tapsilat.dev/api/v1' }}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20, borderBottom: '1px solid #ccc', paddingBottom: 10 }}>
            <button onClick={() => setActiveTab('orders')} disabled={activeTab === 'orders'}>Orders</button>
            <button onClick={() => setActiveTab('terms')} disabled={activeTab === 'terms'}>Payment Terms</button>
            <button onClick={() => setActiveTab('subs')} disabled={activeTab === 'subs'}>Subscriptions</button>
            <button onClick={() => setActiveTab('others')} disabled={activeTab === 'others'}>Org & Health</button>
          </div>

          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'terms' && <PaymentTermsTab />}
          {activeTab === 'subs' && <SubscriptionsTab />}
          {activeTab === 'others' && <OthersTab />}
        </TapsilatProvider>
      ) : (
        <div style={{ color: 'red' }}>Please enter a Bearer Token to start.</div>
      )}
    </div>
  );
};
