window.PROJECT_CONFIG = {
  "projectName": "affiliate-tracking-management-system",
  "displayName": "Affiliate Tracking",
  "shortDescription": "Affiliate Tracking for retail & store management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready affiliate tracking generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Store Admin",
    "Cashier",
    "Sales Manager",
    "Inventory Clerk"
  ],
  "useCases": [
    "Manage affiliate tracking products for Affiliate Tracking",
    "Track affiliate tracking customers and operational ownership",
    "Run process order workflow",
    "Generate affiliate tracking reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "ShoppingBag",
    "heroTitle": "Affiliate Tracking Workspace",
    "heroSubtitle": "Affiliate Tracking workspace for affiliate tracking products, affiliate tracking customers, affiliate tracking orders, affiliate tracking payments, guided workflows, reports, and audit history.",
    "vectorTitle": "Affiliate Tracking vector dashboard",
    "vectorMotifs": [
      "Affiliate Tracking Products",
      "Affiliate Tracking Customers",
      "Affiliate Tracking Orders",
      "Affiliate Tracking Payments",
      "Affiliate Tracking Return Requests"
    ],
    "badge": "Retail Major Project",
    "vectorStyle": "retail-vector"
  },
  "sidebarGroups": [
    {
      "group": "Store Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "ShoppingCart",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Affiliate Tracking Products",
          "icon": "Package",
          "route": "/affiliate-tracking-products",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Affiliate Tracking Customers",
          "icon": "Users",
          "route": "/affiliate-tracking-customers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Affiliate Tracking Orders",
          "icon": "ShoppingCart",
          "route": "/affiliate-tracking-orders",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Affiliate Tracking Payments",
          "icon": "CreditCard",
          "route": "/affiliate-tracking-payments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Affiliate Tracking Return Requests",
          "icon": "RotateCcw",
          "route": "/affiliate-tracking-return-requests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Process Order",
          "icon": "ShoppingBag",
          "route": "/affiliate-tracking-workflows/process-order",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Handle Return",
          "icon": "ShoppingBag",
          "route": "/affiliate-tracking-workflows/handle-return",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Update Store Offer",
          "icon": "ShoppingBag",
          "route": "/affiliate-tracking-workflows/update-store-offer",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "BadgePercent",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AffiliateTrackingProduct",
      "plural": "Affiliate Tracking Products",
      "route": "/affiliate-tracking-products",
      "icon": "Package",
      "fields": [
        {
          "name": "productCode",
          "label": "Affiliate Tracking Product Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Product Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Product Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Affiliate Tracking SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "price",
          "label": "Affiliate Tracking Price",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stock",
          "label": "Affiliate Tracking Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Tracking Products",
        "createAction": "Add Affiliate Tracking Product",
        "intro": "Affiliate Tracking uses affiliate tracking products to handle affiliate tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate tracking products by code, name, category, owner, or status...",
        "emptyState": "No affiliate tracking products have been added yet.",
        "successMessage": "Affiliate Tracking Product saved successfully.",
        "validationMessage": "Please enter valid affiliate tracking products details."
      },
      "seed": [
        {
          "productCode": "ATP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "sku": "ATP-2026-0001",
          "price": 1250,
          "stock": 14,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "productCode": "ATP-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "sku": "ATP-2026-0002",
          "price": 2500,
          "stock": 21,
          "title": "Affiliate Tracking Discount Campaign"
        },
        {
          "productCode": "ATP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "sku": "ATP-2026-0003",
          "price": 3750,
          "stock": 28,
          "title": "Affiliate Tracking Delivery Request"
        },
        {
          "productCode": "ATP-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "sku": "ATP-2026-0004",
          "price": 5000,
          "stock": 35,
          "title": "Affiliate Tracking POS Order"
        },
        {
          "productCode": "ATP-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "sku": "ATP-2026-0005",
          "price": 6250,
          "stock": 42,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "productCode": "ATP-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "sku": "ATP-2026-0006",
          "price": 7500,
          "stock": 49,
          "title": "Affiliate Tracking Discount Campaign"
        },
        {
          "productCode": "ATP-2026-0007",
          "name": "Arjun Verma",
          "category": "Affiliate Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "sku": "ATP-2026-0007",
          "price": 8750,
          "stock": 56,
          "title": "Affiliate Tracking Delivery Request"
        },
        {
          "productCode": "ATP-2026-0008",
          "name": "Meera Iyer",
          "category": "Affiliate Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "sku": "ATP-2026-0008",
          "price": 10000,
          "stock": 63,
          "title": "Affiliate Tracking POS Order"
        },
        {
          "productCode": "ATP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Affiliate Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "sku": "ATP-2026-0009",
          "price": 11250,
          "stock": 70,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "productCode": "ATP-2026-0010",
          "name": "Sara Khan",
          "category": "Affiliate Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "sku": "ATP-2026-0010",
          "price": 12500,
          "stock": 77,
          "title": "Affiliate Tracking Discount Campaign"
        }
      ]
    },
    {
      "name": "AffiliateTrackingCustomer",
      "plural": "Affiliate Tracking Customers",
      "route": "/affiliate-tracking-customers",
      "icon": "Users",
      "fields": [
        {
          "name": "customerCode",
          "label": "Affiliate Tracking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Affiliate Tracking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Affiliate Tracking Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "loyaltyPoints",
          "label": "Affiliate Tracking Loyalty Points",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Tracking Customers",
        "createAction": "Manage Affiliate Tracking Customer",
        "intro": "Affiliate Tracking uses affiliate tracking customers to handle affiliate tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate tracking customers by code, name, category, owner, or status...",
        "emptyState": "No affiliate tracking customers have been added yet.",
        "successMessage": "Affiliate Tracking Customer saved successfully.",
        "validationMessage": "Please enter valid affiliate tracking customers details."
      },
      "seed": [
        {
          "customerCode": "ATC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "loyaltyPoints": "Northstar Operations Affiliate Tracking Customer 1",
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "customerCode": "ATC-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "loyaltyPoints": "Greenfield Services Affiliate Tracking Customer 2",
          "title": "Affiliate Tracking Discount Campaign"
        },
        {
          "customerCode": "ATC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "loyaltyPoints": "BluePeak Solutions Affiliate Tracking Customer 3",
          "title": "Affiliate Tracking Delivery Request"
        },
        {
          "customerCode": "ATC-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "loyaltyPoints": "MetroCare Group Affiliate Tracking Customer 4",
          "title": "Affiliate Tracking POS Order"
        },
        {
          "customerCode": "ATC-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "loyaltyPoints": "Sunrise Associates Affiliate Tracking Customer 5",
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "customerCode": "ATC-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "loyaltyPoints": "Vertex Admin Office Affiliate Tracking Customer 6",
          "title": "Affiliate Tracking Discount Campaign"
        }
      ]
    },
    {
      "name": "AffiliateTrackingOrder",
      "plural": "Affiliate Tracking Orders",
      "route": "/affiliate-tracking-orders",
      "icon": "ShoppingCart",
      "fields": [
        {
          "name": "orderCode",
          "label": "Affiliate Tracking Order Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Order Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Order Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Affiliate Tracking Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Affiliate Tracking Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderValue",
          "label": "Affiliate Tracking Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Tracking Orders",
        "createAction": "Manage Affiliate Tracking Order",
        "intro": "Affiliate Tracking uses affiliate tracking orders to handle affiliate tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate tracking orders by code, name, category, owner, or status...",
        "emptyState": "No affiliate tracking orders have been added yet.",
        "successMessage": "Affiliate Tracking Order saved successfully.",
        "validationMessage": "Please enter valid affiliate tracking orders details."
      },
      "seed": [
        {
          "orderCode": "ATO-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "orderNo": "ATO-2026-0001",
          "orderDate": "2026-05-01",
          "orderValue": 1250,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "orderCode": "ATO-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "orderNo": "ATO-2026-0002",
          "orderDate": "2026-05-02",
          "orderValue": 2500,
          "title": "Affiliate Tracking Discount Campaign"
        },
        {
          "orderCode": "ATO-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "orderNo": "ATO-2026-0003",
          "orderDate": "2026-05-03",
          "orderValue": 3750,
          "title": "Affiliate Tracking Delivery Request"
        },
        {
          "orderCode": "ATO-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "orderNo": "ATO-2026-0004",
          "orderDate": "2026-05-04",
          "orderValue": 5000,
          "title": "Affiliate Tracking POS Order"
        },
        {
          "orderCode": "ATO-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "orderNo": "ATO-2026-0005",
          "orderDate": "2026-05-05",
          "orderValue": 6250,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "orderCode": "ATO-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "orderNo": "ATO-2026-0006",
          "orderDate": "2026-05-06",
          "orderValue": 7500,
          "title": "Affiliate Tracking Discount Campaign"
        }
      ]
    },
    {
      "name": "AffiliateTrackingPayment",
      "plural": "Affiliate Tracking Payments",
      "route": "/affiliate-tracking-payments",
      "icon": "CreditCard",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Affiliate Tracking Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Affiliate Tracking Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentMethod",
          "label": "Affiliate Tracking Payment Method",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentStatus",
          "label": "Affiliate Tracking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Tracking Payments",
        "createAction": "Manage Affiliate Tracking Payment",
        "intro": "Affiliate Tracking uses affiliate tracking payments to handle affiliate tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate tracking payments by code, name, category, owner, or status...",
        "emptyState": "No affiliate tracking payments have been added yet.",
        "successMessage": "Affiliate Tracking Payment saved successfully.",
        "validationMessage": "Please enter valid affiliate tracking payments details."
      },
      "seed": [
        {
          "paymentCode": "ATP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "paymentNo": "ATP-2026-0001",
          "paymentMethod": "Pending",
          "paymentStatus": "Active",
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "paymentCode": "ATP-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "paymentNo": "ATP-2026-0002",
          "paymentMethod": "Approved",
          "paymentStatus": "Pending Review",
          "title": "Affiliate Tracking Discount Campaign"
        },
        {
          "paymentCode": "ATP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "paymentNo": "ATP-2026-0003",
          "paymentMethod": "Closed",
          "paymentStatus": "Approved",
          "title": "Affiliate Tracking Delivery Request"
        },
        {
          "paymentCode": "ATP-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "paymentNo": "ATP-2026-0004",
          "paymentMethod": "Active",
          "paymentStatus": "In Progress",
          "title": "Affiliate Tracking POS Order"
        },
        {
          "paymentCode": "ATP-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "paymentNo": "ATP-2026-0005",
          "paymentMethod": "Pending",
          "paymentStatus": "Closed",
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "paymentCode": "ATP-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "paymentNo": "ATP-2026-0006",
          "paymentMethod": "Approved",
          "paymentStatus": "Escalated",
          "title": "Affiliate Tracking Discount Campaign"
        }
      ]
    },
    {
      "name": "AffiliateTrackingReturnRequest",
      "plural": "Affiliate Tracking Return Requests",
      "route": "/affiliate-tracking-return-requests",
      "icon": "RotateCcw",
      "fields": [
        {
          "name": "returnRequestCode",
          "label": "Affiliate Tracking ReturnRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking ReturnRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking ReturnRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "returnNo",
          "label": "Affiliate Tracking Return Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Affiliate Tracking Return Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Affiliate Tracking Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Affiliate Tracking Return Requests",
        "createAction": "Manage Affiliate Tracking ReturnRequest",
        "intro": "Affiliate Tracking uses affiliate tracking return requests to handle affiliate tracking operations with domain-specific tracking.",
        "searchPlaceholder": "Search affiliate tracking return requests by code, name, category, owner, or status...",
        "emptyState": "No affiliate tracking return requests have been added yet.",
        "successMessage": "Affiliate Tracking Return Request saved successfully.",
        "validationMessage": "Please enter valid affiliate tracking return requests details."
      },
      "seed": [
        {
          "returnRequestCode": "ATRR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Affiliate Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "returnNo": "ATRR-2026-0001",
          "reason": "Northstar Operations Affiliate Tracking Return Request 1",
          "refundAmount": 1250,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "returnRequestCode": "ATRR-2026-0002",
          "name": "Diya Patel",
          "category": "Affiliate Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "returnNo": "ATRR-2026-0002",
          "reason": "Greenfield Services Affiliate Tracking Return Request 2",
          "refundAmount": 2500,
          "title": "Affiliate Tracking Discount Campaign"
        },
        {
          "returnRequestCode": "ATRR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Affiliate Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "returnNo": "ATRR-2026-0003",
          "reason": "BluePeak Solutions Affiliate Tracking Return Request 3",
          "refundAmount": 3750,
          "title": "Affiliate Tracking Delivery Request"
        },
        {
          "returnRequestCode": "ATRR-2026-0004",
          "name": "Ananya Rao",
          "category": "Affiliate Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "returnNo": "ATRR-2026-0004",
          "reason": "MetroCare Group Affiliate Tracking Return Request 4",
          "refundAmount": 5000,
          "title": "Affiliate Tracking POS Order"
        },
        {
          "returnRequestCode": "ATRR-2026-0005",
          "name": "Kabir Singh",
          "category": "Affiliate Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "returnNo": "ATRR-2026-0005",
          "reason": "Sunrise Associates Affiliate Tracking Return Request 5",
          "refundAmount": 6250,
          "title": "Affiliate Tracking Catalog Product"
        },
        {
          "returnRequestCode": "ATRR-2026-0006",
          "name": "Isha Nair",
          "category": "Affiliate Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "returnNo": "ATRR-2026-0006",
          "reason": "Vertex Admin Office Affiliate Tracking Return Request 6",
          "refundAmount": 7500,
          "title": "Affiliate Tracking Discount Campaign"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "ProcessOrder",
      "label": "Process Order",
      "description": "Process Order for affiliate tracking with clear steps, ownership, and audit-ready status updates.",
      "route": "/affiliate-tracking-workflows/process-order",
      "steps": [
        "Select Customer",
        "Add Products",
        "Apply Discount",
        "Complete Payment"
      ],
      "actions": [
        "Select Customer",
        "Add Products",
        "Apply Discount",
        "Complete Payment"
      ],
      "serviceMethod": "processOrder",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "HandleReturn",
      "label": "Handle Return",
      "description": "Handle Return for affiliate tracking with clear steps, ownership, and audit-ready status updates.",
      "route": "/affiliate-tracking-workflows/handle-return",
      "steps": [
        "Find Order",
        "Capture Reason",
        "Approve Refund",
        "Restock Product"
      ],
      "actions": [
        "Find Order",
        "Capture Reason",
        "Approve Refund",
        "Restock Product"
      ],
      "serviceMethod": "handleReturn",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "UpdateStoreOffer",
      "label": "Update Store Offer",
      "description": "Update Store Offer for affiliate tracking with clear steps, ownership, and audit-ready status updates.",
      "route": "/affiliate-tracking-workflows/update-store-offer",
      "steps": [
        "Select Products",
        "Set Discount",
        "Approve Campaign",
        "Publish Offer"
      ],
      "actions": [
        "Select Products",
        "Set Discount",
        "Approve Campaign",
        "Publish Offer"
      ],
      "serviceMethod": "updateStoreOffer",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "retail-affiliate-tracking",
    "sidebarTitle": "Affiliate Tracking for retail & store management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "affiliate-tracking-management-system",
    "displayName": "Affiliate Tracking",
    "domain": "retail-affiliate-tracking",
    "designTemplateId": "retail-sidebar-ops",
    "designTemplateName": "Affiliate Tracking Sidebar Ops",
    "style": "retail-major-project",
    "styleDescription": "Affiliate Tracking layout with retail-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#c2410c",
      "accent": "#2563eb",
      "background": "#fff7ed",
      "surface": "#ffffff",
      "muted": "#fed7aa",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "retail-vector",
    "vectorFamily": "retail-affiliate-tracking",
    "illustration": {
      "title": "Affiliate Tracking visual",
      "motifs": [
        "Affiliate Tracking Products",
        "Affiliate Tracking Customers",
        "Affiliate Tracking Orders",
        "Affiliate Tracking Payments"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Affiliate Tracking Command Center",
  "dashboardIntro": "Affiliate Tracking shows affiliate tracking products, affiliate tracking customers, affiliate tracking orders, affiliate tracking payments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Affiliate Tracking Workflow Board",
  "tableSearchPlaceholder": "Search affiliate tracking products, affiliate tracking customers, affiliate tracking orders...",
  "emptyState": "No affiliate tracking products found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "ShoppingCart",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-products",
      "label": "Affiliate Tracking Products",
      "icon": "Package",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-customers",
      "label": "Affiliate Tracking Customers",
      "icon": "Users",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-orders",
      "label": "Affiliate Tracking Orders",
      "icon": "ShoppingCart",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-payments",
      "label": "Affiliate Tracking Payments",
      "icon": "CreditCard",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-return-requests",
      "label": "Affiliate Tracking Return Requests",
      "icon": "RotateCcw",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-workflows/process-order",
      "label": "Process Order",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-workflows/handle-return",
      "label": "Handle Return",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/affiliate-tracking-workflows/update-store-offer",
      "label": "Update Store Offer",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "BadgePercent",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AffiliateTrackingProduct",
      "title": "Total Orders",
      "helper": "count metric from AffiliateTrackingProduct",
      "sourceEntity": "AffiliateTrackingProduct",
      "metric": "count",
      "value": "16"
    },
    {
      "key": "domain:AffiliateTrackingCustomer",
      "title": "Sales Revenue",
      "helper": "pendingCount metric from AffiliateTrackingCustomer",
      "sourceEntity": "AffiliateTrackingCustomer",
      "metric": "pendingCount",
      "value": "24"
    },
    {
      "key": "domain:AffiliateTrackingOrder",
      "title": "Pending Returns",
      "helper": "sumValue metric from AffiliateTrackingOrder",
      "sourceEntity": "AffiliateTrackingOrder",
      "metric": "sumValue",
      "value": "47"
    },
    {
      "key": "domain:AffiliateTrackingPayment",
      "title": "Active Customers",
      "helper": "todayCount metric from AffiliateTrackingPayment",
      "sourceEntity": "AffiliateTrackingPayment",
      "metric": "todayCount",
      "value": "41"
    }
  ],
  "domainModules": [
    {
      "title": "Affiliate Tracking Products",
      "description": "Affiliate Tracking Products module with Affiliate Tracking Product Code, Affiliate Tracking Product Name, Affiliate Tracking Category, Retail & Store Management Owner.",
      "metric": "32",
      "tone": "blue"
    },
    {
      "title": "Affiliate Tracking Customers",
      "description": "Affiliate Tracking Customers module with Affiliate Tracking Customer Code, Affiliate Tracking Customer Name, Affiliate Tracking Category, Retail & Store Management Owner.",
      "metric": "29",
      "tone": "emerald"
    },
    {
      "title": "Affiliate Tracking Orders",
      "description": "Affiliate Tracking Orders module with Affiliate Tracking Order Code, Affiliate Tracking Order Name, Affiliate Tracking Category, Retail & Store Management Owner.",
      "metric": "37",
      "tone": "amber"
    },
    {
      "title": "Affiliate Tracking Payments",
      "description": "Affiliate Tracking Payments module with Affiliate Tracking Payment Code, Affiliate Tracking Payment Name, Affiliate Tracking Category, Retail & Store Management Owner.",
      "metric": "35",
      "tone": "rose"
    },
    {
      "title": "Affiliate Tracking Return Requests",
      "description": "Affiliate Tracking Return Requests module with Affiliate Tracking ReturnRequest Code, Affiliate Tracking ReturnRequest Name, Affiliate Tracking Category, Retail & Store Management Owner.",
      "metric": "36",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Customer",
    "Add Products",
    "Apply Discount",
    "Complete Payment"
  ],
  "quickActions": [
    "Process Order",
    "Handle Return",
    "Update Store Offer"
  ],
  "insightPanels": [
    {
      "title": "Process Order",
      "value": "7",
      "description": "Process Order for affiliate tracking with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Handle Return",
      "value": "13",
      "description": "Handle Return for affiliate tracking with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Update Store Offer",
      "value": "12",
      "description": "Update Store Offer for affiliate tracking with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "productCode",
      "label": "Affiliate Tracking Product Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Affiliate Tracking Product Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Affiliate Tracking Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Retail & Store Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Affiliate Tracking Product Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "sku",
      "label": "Affiliate Tracking SKU Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "price",
      "label": "Affiliate Tracking Price",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "stock",
      "label": "Affiliate Tracking Stock",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AffiliateTrackingProduct",
    "title": "Affiliate Tracking Products",
    "route": "/affiliate-tracking-products",
    "createAction": "Add Affiliate Tracking Product",
    "intro": "Affiliate Tracking uses affiliate tracking products to handle affiliate tracking operations with domain-specific tracking.",
    "searchPlaceholder": "Search affiliate tracking products by code, name, category, owner, or status...",
    "emptyState": "No affiliate tracking products have been added yet.",
    "fields": [
      {
        "name": "productCode",
        "label": "Affiliate Tracking Product Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Affiliate Tracking Product Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Affiliate Tracking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Retail & Store Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Affiliate Tracking Product Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "sku",
        "label": "Affiliate Tracking SKU Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "price",
        "label": "Affiliate Tracking Price",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "stock",
        "label": "Affiliate Tracking Stock",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "productCode",
        "label": "Affiliate Tracking Product Code"
      },
      {
        "key": "name",
        "label": "Affiliate Tracking Product Name"
      },
      {
        "key": "category",
        "label": "Affiliate Tracking Category"
      },
      {
        "key": "ownerName",
        "label": "Retail & Store Management Owner"
      },
      {
        "key": "status",
        "label": "Affiliate Tracking Product Status"
      },
      {
        "key": "sku",
        "label": "Affiliate Tracking SKU Code"
      },
      {
        "key": "price",
        "label": "Affiliate Tracking Price"
      },
      {
        "key": "stock",
        "label": "Affiliate Tracking Stock"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AffiliateTrackingCustomer",
    "title": "Affiliate Tracking Customers",
    "route": "/affiliate-tracking-customers",
    "createAction": "Manage Affiliate Tracking Customer",
    "intro": "Affiliate Tracking uses affiliate tracking customers to handle affiliate tracking operations with domain-specific tracking.",
    "searchPlaceholder": "Search affiliate tracking customers by code, name, category, owner, or status...",
    "emptyState": "No affiliate tracking customers have been added yet.",
    "fields": [
      {
        "name": "customerCode",
        "label": "Affiliate Tracking Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Affiliate Tracking Customer Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Affiliate Tracking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Retail & Store Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Affiliate Tracking Customer Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "customerCode",
        "label": "Affiliate Tracking Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Affiliate Tracking Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "loyaltyPoints",
        "label": "Affiliate Tracking Loyalty Points",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "customerCode",
        "label": "Affiliate Tracking Customer Code"
      },
      {
        "key": "name",
        "label": "Affiliate Tracking Customer Name"
      },
      {
        "key": "category",
        "label": "Affiliate Tracking Category"
      },
      {
        "key": "ownerName",
        "label": "Retail & Store Management Owner"
      },
      {
        "key": "status",
        "label": "Affiliate Tracking Customer Status"
      },
      {
        "key": "customerCode",
        "label": "Affiliate Tracking Customer Code"
      },
      {
        "key": "phone",
        "label": "Affiliate Tracking Phone Number"
      },
      {
        "key": "loyaltyPoints",
        "label": "Affiliate Tracking Loyalty Points"
      }
    ]
  },
  "entityPages": {
    "AffiliateTrackingProduct": {
      "entityName": "AffiliateTrackingProduct",
      "title": "Affiliate Tracking Products",
      "route": "/affiliate-tracking-products",
      "createAction": "Add Affiliate Tracking Product",
      "intro": "Affiliate Tracking uses affiliate tracking products to handle affiliate tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate tracking products by code, name, category, owner, or status...",
      "emptyState": "No affiliate tracking products have been added yet.",
      "fields": [
        {
          "name": "productCode",
          "label": "Affiliate Tracking Product Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Product Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Product Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Affiliate Tracking SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "price",
          "label": "Affiliate Tracking Price",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stock",
          "label": "Affiliate Tracking Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "productCode",
          "label": "Affiliate Tracking Product Code"
        },
        {
          "key": "name",
          "label": "Affiliate Tracking Product Name"
        },
        {
          "key": "category",
          "label": "Affiliate Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Tracking Product Status"
        },
        {
          "key": "sku",
          "label": "Affiliate Tracking SKU Code"
        },
        {
          "key": "price",
          "label": "Affiliate Tracking Price"
        },
        {
          "key": "stock",
          "label": "Affiliate Tracking Stock"
        }
      ]
    },
    "AffiliateTrackingCustomer": {
      "entityName": "AffiliateTrackingCustomer",
      "title": "Affiliate Tracking Customers",
      "route": "/affiliate-tracking-customers",
      "createAction": "Manage Affiliate Tracking Customer",
      "intro": "Affiliate Tracking uses affiliate tracking customers to handle affiliate tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate tracking customers by code, name, category, owner, or status...",
      "emptyState": "No affiliate tracking customers have been added yet.",
      "fields": [
        {
          "name": "customerCode",
          "label": "Affiliate Tracking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Affiliate Tracking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Affiliate Tracking Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "loyaltyPoints",
          "label": "Affiliate Tracking Loyalty Points",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "customerCode",
          "label": "Affiliate Tracking Customer Code"
        },
        {
          "key": "name",
          "label": "Affiliate Tracking Customer Name"
        },
        {
          "key": "category",
          "label": "Affiliate Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Tracking Customer Status"
        },
        {
          "key": "customerCode",
          "label": "Affiliate Tracking Customer Code"
        },
        {
          "key": "phone",
          "label": "Affiliate Tracking Phone Number"
        },
        {
          "key": "loyaltyPoints",
          "label": "Affiliate Tracking Loyalty Points"
        }
      ]
    },
    "AffiliateTrackingOrder": {
      "entityName": "AffiliateTrackingOrder",
      "title": "Affiliate Tracking Orders",
      "route": "/affiliate-tracking-orders",
      "createAction": "Manage Affiliate Tracking Order",
      "intro": "Affiliate Tracking uses affiliate tracking orders to handle affiliate tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate tracking orders by code, name, category, owner, or status...",
      "emptyState": "No affiliate tracking orders have been added yet.",
      "fields": [
        {
          "name": "orderCode",
          "label": "Affiliate Tracking Order Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Order Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Order Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Affiliate Tracking Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Affiliate Tracking Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderValue",
          "label": "Affiliate Tracking Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "orderCode",
          "label": "Affiliate Tracking Order Code"
        },
        {
          "key": "name",
          "label": "Affiliate Tracking Order Name"
        },
        {
          "key": "category",
          "label": "Affiliate Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Tracking Order Status"
        },
        {
          "key": "orderNo",
          "label": "Affiliate Tracking Order Number"
        },
        {
          "key": "orderDate",
          "label": "Affiliate Tracking Order Date"
        },
        {
          "key": "orderValue",
          "label": "Affiliate Tracking Order Value"
        }
      ]
    },
    "AffiliateTrackingPayment": {
      "entityName": "AffiliateTrackingPayment",
      "title": "Affiliate Tracking Payments",
      "route": "/affiliate-tracking-payments",
      "createAction": "Manage Affiliate Tracking Payment",
      "intro": "Affiliate Tracking uses affiliate tracking payments to handle affiliate tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate tracking payments by code, name, category, owner, or status...",
      "emptyState": "No affiliate tracking payments have been added yet.",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Affiliate Tracking Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Affiliate Tracking Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentMethod",
          "label": "Affiliate Tracking Payment Method",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentStatus",
          "label": "Affiliate Tracking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "paymentCode",
          "label": "Affiliate Tracking Payment Code"
        },
        {
          "key": "name",
          "label": "Affiliate Tracking Payment Name"
        },
        {
          "key": "category",
          "label": "Affiliate Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Tracking Payment Status"
        },
        {
          "key": "paymentNo",
          "label": "Affiliate Tracking Payment Number"
        },
        {
          "key": "paymentMethod",
          "label": "Affiliate Tracking Payment Method"
        },
        {
          "key": "paymentStatus",
          "label": "Affiliate Tracking Payment Status"
        }
      ]
    },
    "AffiliateTrackingReturnRequest": {
      "entityName": "AffiliateTrackingReturnRequest",
      "title": "Affiliate Tracking Return Requests",
      "route": "/affiliate-tracking-return-requests",
      "createAction": "Manage Affiliate Tracking ReturnRequest",
      "intro": "Affiliate Tracking uses affiliate tracking return requests to handle affiliate tracking operations with domain-specific tracking.",
      "searchPlaceholder": "Search affiliate tracking return requests by code, name, category, owner, or status...",
      "emptyState": "No affiliate tracking return requests have been added yet.",
      "fields": [
        {
          "name": "returnRequestCode",
          "label": "Affiliate Tracking ReturnRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Affiliate Tracking ReturnRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Affiliate Tracking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Affiliate Tracking ReturnRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "returnNo",
          "label": "Affiliate Tracking Return Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Affiliate Tracking Return Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Affiliate Tracking Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "returnRequestCode",
          "label": "Affiliate Tracking ReturnRequest Code"
        },
        {
          "key": "name",
          "label": "Affiliate Tracking ReturnRequest Name"
        },
        {
          "key": "category",
          "label": "Affiliate Tracking Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Affiliate Tracking ReturnRequest Status"
        },
        {
          "key": "returnNo",
          "label": "Affiliate Tracking Return Number"
        },
        {
          "key": "reason",
          "label": "Affiliate Tracking Return Reason"
        },
        {
          "key": "refundAmount",
          "label": "Affiliate Tracking Refund Amount"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready affiliate tracking generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage affiliate tracking products for Affiliate Tracking, Track affiliate tracking customers and operational ownership, Run process order workflow, Generate affiliate tracking reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Affiliate Tracking domain modelling, Retail & Store Management CRUD and dashboard design, Affiliate Tracking workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Affiliate Tracking needs a focused system for affiliate tracking products, affiliate tracking customers, affiliate tracking orders, affiliate tracking payments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Affiliate Tracking domain modelling",
      "Retail & Store Management CRUD and dashboard design",
      "Affiliate Tracking workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
