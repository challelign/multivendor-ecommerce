# Telebirr Integration Usage Guide

I've implemented the Telebirr features so they can be accessed in **two ways**: via secure **Next.js Server Actions** (for your frontend UI) and via **REST API routes** (for background services or external callbacks).

---

## 1. Frontend Usage (Server Actions)

Use these inside your React components or other Server Actions. They automatically handle authentication and Payload CMS updates.

### Querying an Order Status
```tsx
'use client'

import { queryTelebirrOrderAction } from '@/app/[locale]/(app)/payment/actions';
import { useState } from 'react';

export function PaymentStatusChecker({ merchOrderId }: { merchOrderId: string }) {
  const [status, setStatus] = useState<string>('');

  const checkStatus = async () => {
    const result = await queryTelebirrOrderAction(merchOrderId);
    if (result.error) {
      alert(result.error);
    } else {
      setStatus(result.status); // e.g., 'success', 'failed', 'pending'
      console.log('Full Biz Content:', result.bizContent);
    }
  };

  return (
    <div>
      <p>Current Database Status: {status}</p>
      <button onClick={checkStatus}>Refresh Status from Telebirr</button>
    </div>
  );
}
```

### Initiating a Mandate Order (Subscription)
```tsx
import { createMandateOrderAction } from '@/app/[locale]/(app)/payment/actions';

const handleSubscribe = async () => {
  const result = await createMandateOrderAction({
    title: "Monthly Subscription",
    amount: 500,
    productId: "PROD_123",
    contractNo: "CONT_456"
  });

  if (result.checkoutUrl) {
    window.location.href = result.checkoutUrl;
  }
};
```

---

## 2. API Usage (REST/External)

Use these for background workers or external systems that need to check payment status without a browser session.

### Querying via cURL
**Endpoint**: `POST /api/payments/telebirr/query`

```bash
curl -X POST http://localhost:3000/api/payments/telebirr/query \
  -H "Content-Type: application/json" \
  -d '{
    "merchOrderId": "1711314234567"
  }'
```

**Note**: This API route also updates the Payload CMS status automatically if it finds a matching record.

---

## 3. Webhook (Notify Callback)
**Endpoint**: `POST /api/payments/telebirr/notify`

This is the URL you provided to Telebirr as `notify_url`.
- **Security**: It now requires `TELEBIRR_PUBLIC_KEY` in your `.env` to verify signatures.
- **Automation**: It identifies the payment record by `transactionId` and marks it as `success` upon receiving a valid "SUCCESS" payload.
