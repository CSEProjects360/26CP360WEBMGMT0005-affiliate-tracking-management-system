# API Documentation

The backend exposes REST APIs for Affiliate Tracking Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AffiliateTrackingProduct` | List Affiliate Tracking Products |
| POST | `/api/domain/AffiliateTrackingProduct` | Create Affiliate Tracking Products entry |
| GET | `/api/domain/AffiliateTrackingCustomer` | List Affiliate Tracking Customers |
| POST | `/api/domain/AffiliateTrackingCustomer` | Create Affiliate Tracking Customers entry |
| GET | `/api/domain/AffiliateTrackingOrder` | List Affiliate Tracking Orders |
| POST | `/api/domain/AffiliateTrackingOrder` | Create Affiliate Tracking Orders entry |
| GET | `/api/domain/AffiliateTrackingPayment` | List Affiliate Tracking Payments |
| POST | `/api/domain/AffiliateTrackingPayment` | Create Affiliate Tracking Payments entry |
| GET | `/api/domain/AffiliateTrackingReturnRequest` | List Affiliate Tracking Return Requests |
| POST | `/api/domain/AffiliateTrackingReturnRequest` | Create Affiliate Tracking Return Requests entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
