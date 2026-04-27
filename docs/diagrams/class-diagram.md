# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AffiliateTrackingProduct {
    +productCode
    +name
    +category
    +ownerName
    +status
    +sku
  }
  class AffiliateTrackingCustomer {
    +customerCode
    +name
    +category
    +ownerName
    +status
    +customerCode
  }
  class AffiliateTrackingOrder {
    +orderCode
    +name
    +category
    +ownerName
    +status
    +orderNo
  }
  class AffiliateTrackingPayment {
    +paymentCode
    +name
    +category
    +ownerName
    +status
    +paymentNo
  }
  class AffiliateTrackingReturnRequest {
    +returnRequestCode
    +name
    +category
    +ownerName
    +status
    +returnNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AffiliateTrackingProduct --> AffiliateTrackingCustomer
  AffiliateTrackingProduct --> AffiliateTrackingOrder
  AffiliateTrackingProduct --> AffiliateTrackingPayment
  AffiliateTrackingProduct --> AffiliateTrackingReturnRequest
  User --> AuditLog
```
