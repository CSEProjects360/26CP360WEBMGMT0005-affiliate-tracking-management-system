# ER Diagram

This ER diagram describes the main database relationships for Affiliate Tracking Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Affiliate Tracking Products, Affiliate Tracking Customers, Affiliate Tracking Orders, Affiliate Tracking Payments, Affiliate Tracking Return Requests. Key fields include Affiliate Tracking Products with Affiliate Tracking Product Code, Affiliate Tracking Product Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Product Status, Affiliate Tracking SKU Code, Affiliate Tracking Price, Affiliate Tracking Stock; Affiliate Tracking Customers with Affiliate Tracking Customer Code, Affiliate Tracking Customer Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Customer Status, Affiliate Tracking Customer Code, Affiliate Tracking Phone Number, Affiliate Tracking Loyalty Points; Affiliate Tracking Orders with Affiliate Tracking Order Code, Affiliate Tracking Order Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Order Status, Affiliate Tracking Order Number, Affiliate Tracking Order Date, Affiliate Tracking Order Value; Affiliate Tracking Payments with Affiliate Tracking Payment Code, Affiliate Tracking Payment Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Payment Status, Affiliate Tracking Payment Number, Affiliate Tracking Payment Method, Affiliate Tracking Payment Status; Affiliate Tracking Return Requests with Affiliate Tracking ReturnRequest Code, Affiliate Tracking ReturnRequest Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking ReturnRequest Status, Affiliate Tracking Return Number, Affiliate Tracking Return Reason, Affiliate Tracking Refund Amount.

## Entity Field Summary

- Affiliate Tracking Products: Affiliate Tracking Product Code, Affiliate Tracking Product Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Product Status, Affiliate Tracking SKU Code, Affiliate Tracking Price, Affiliate Tracking Stock
- Affiliate Tracking Customers: Affiliate Tracking Customer Code, Affiliate Tracking Customer Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Customer Status, Affiliate Tracking Customer Code, Affiliate Tracking Phone Number, Affiliate Tracking Loyalty Points
- Affiliate Tracking Orders: Affiliate Tracking Order Code, Affiliate Tracking Order Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Order Status, Affiliate Tracking Order Number, Affiliate Tracking Order Date, Affiliate Tracking Order Value
- Affiliate Tracking Payments: Affiliate Tracking Payment Code, Affiliate Tracking Payment Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Payment Status, Affiliate Tracking Payment Number, Affiliate Tracking Payment Method, Affiliate Tracking Payment Status
- Affiliate Tracking Return Requests: Affiliate Tracking ReturnRequest Code, Affiliate Tracking ReturnRequest Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking ReturnRequest Status, Affiliate Tracking Return Number, Affiliate Tracking Return Reason, Affiliate Tracking Refund Amount
