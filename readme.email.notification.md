# Marketplace Email Notification & Analytics System

This document outlines the automated notification system and product analytics implemented for the Agrado Marketplace.

## 1. Automated Notifications (Cron Tasks)

The system runs two primary automated email tasks via a single endpoint: `/api/cron/notify-expiry`.

### A. Expiry Warning Alerts
- **Frequency**: Intended to run once per hour or daily.
- **Threshold**: Targets products expiring in exactly **48 hours** (specifically within a 47-49 hour window).
- **Purpose**: Encourages tenants to renew paid listings before they disappear from search results.
- **Audience**: All users linked to the Store (Tenant) that owns the product.

### B. Free Plan Upsell Nudge
- **Threshold**: Targets products on the **Free Plan** (`price: 0`) that were created **more than 24 hours ago**.
- **State Tracking**: Uses the `upsellEmailSent` field in the Products collection to ensure each product only triggers one nudge.
- **Purpose**: Converts free users to featured/paid plans by highlighting growth benefits.

---

## 2. Configuration & Setup

### Environment Variables (`.env`)
Ensure the following SMTP settings are configured:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CRON_SECRET=your-random-secret
```

### Cron Job Integration
To automate these tasks, set up an external cron job (e.g., via GitHub Actions, Cron-job.org, or Vercel Cron) to hit the following URL:
- **URL**: `https://your-domain.com/api/cron/notify-expiry`
- **Auth**: If `CRON_SECRET` is used, include the header `Authorization: Bearer <your-secret>`.

---

## 3. Manual Testing

You can manually trigger the notification logic for testing without waiting for the natural windows.

### Test Mode (Bypass Date Filters)
To verify SMTP and see the email design for a specific product, use the `testProductId` parameter:
- **URL**: `http://localhost:3000/api/cron/notify-expiry?testProductId=<PRODUCT_ID>`
- **Note**: You must be logged in as an admin to hit this endpoint locally if you haven't enabled the `CRON_SECRET` bypass.

### Debugging Logs
If emails are failing to send, check the console for detailed logs:
- `[NotificationService] Sent expiry warning...`: Success.
- `[NotificationService] Failed to notify...`: Failure (includes full error message and stack trace).

---

## 4. Product Analytics

The system also tracks user engagement to provide tenants with "Proof of Value."

### Tracked Metrics
- **Views Count**: Incremented every time a product detail page is loaded.
- **Chat Clicks**: Incremented when a user clicks "Chat with Seller."

### Analytics Dashboard
Found in the **Stores (Tenants)** collection in the Admin Panel:
- **Total Views**: Aggregate traffic across all store listings.
- **Direct Interactions**: Total chat initiations.
- **Performance Chart**: Top 5 listings visualized by engagement.

---

## 5. Troubleshooting

- **Email not appearing?** Check your "Spam" folder or verify your Gmail App Password.
- **Product not being picked up?**
    - For Expiry: Expiry date must be between 47 and 49 hours in the future.
    - For Upsell: Creation date must be more than 24 hours in the past AND `upsellEmailSent` must be false.
