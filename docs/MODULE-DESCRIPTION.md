# Module Description

Affiliate Tracking Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Affiliate Tracking Products, Affiliate Tracking Customers, Affiliate Tracking Orders, Affiliate Tracking Payments, and Affiliate Tracking Return Requests statistics, insight panels, and domain workflow status.
- Affiliate Tracking Products: Manages affiliate tracking products with affiliate tracking product code, affiliate tracking product name, affiliate tracking category, retail & store management owner, affiliate tracking product status, affiliate tracking sku code, affiliate tracking price, affiliate tracking stock.
- Affiliate Tracking Customers: Manages affiliate tracking customers with affiliate tracking customer code, affiliate tracking customer name, affiliate tracking category, retail & store management owner, affiliate tracking customer status, affiliate tracking customer code, affiliate tracking phone number, affiliate tracking loyalty points.
- Affiliate Tracking Orders: Manages affiliate tracking orders with affiliate tracking order code, affiliate tracking order name, affiliate tracking category, retail & store management owner, affiliate tracking order status, affiliate tracking order number, affiliate tracking order date, affiliate tracking order value.
- Affiliate Tracking Payments: Manages affiliate tracking payments with affiliate tracking payment code, affiliate tracking payment name, affiliate tracking category, retail & store management owner, affiliate tracking payment status, affiliate tracking payment number, affiliate tracking payment method, affiliate tracking payment status.
- Affiliate Tracking Return Requests: Manages affiliate tracking return requests with affiliate tracking returnrequest code, affiliate tracking returnrequest name, affiliate tracking category, retail & store management owner, affiliate tracking returnrequest status, affiliate tracking return number, affiliate tracking return reason, affiliate tracking refund amount.
- Process Order: Supports workflow steps such as Select Customer, Add Products, Apply Discount, Complete Payment.
- Handle Return: Supports workflow steps such as Find Order, Capture Reason, Approve Refund, Restock Product.
- Update Store Offer: Supports workflow steps such as Select Products, Set Discount, Approve Campaign, Publish Offer.
- Reports: Provides summary views for Affiliate Tracking Products, Affiliate Tracking Customers, Affiliate Tracking Orders, Affiliate Tracking Payments, and Affiliate Tracking Return Requests and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Affiliate Tracking Products: Affiliate Tracking Product Code, Affiliate Tracking Product Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Product Status, Affiliate Tracking SKU Code, Affiliate Tracking Price, Affiliate Tracking Stock
- Affiliate Tracking Customers: Affiliate Tracking Customer Code, Affiliate Tracking Customer Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Customer Status, Affiliate Tracking Customer Code, Affiliate Tracking Phone Number, Affiliate Tracking Loyalty Points
- Affiliate Tracking Orders: Affiliate Tracking Order Code, Affiliate Tracking Order Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Order Status, Affiliate Tracking Order Number, Affiliate Tracking Order Date, Affiliate Tracking Order Value
- Affiliate Tracking Payments: Affiliate Tracking Payment Code, Affiliate Tracking Payment Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking Payment Status, Affiliate Tracking Payment Number, Affiliate Tracking Payment Method, Affiliate Tracking Payment Status
- Affiliate Tracking Return Requests: Affiliate Tracking ReturnRequest Code, Affiliate Tracking ReturnRequest Name, Affiliate Tracking Category, Retail & Store Management Owner, Affiliate Tracking ReturnRequest Status, Affiliate Tracking Return Number, Affiliate Tracking Return Reason, Affiliate Tracking Refund Amount

## Domain Workflows

- Process Order: Select Customer -> Add Products -> Apply Discount -> Complete Payment
- Handle Return: Find Order -> Capture Reason -> Approve Refund -> Restock Product
- Update Store Offer: Select Products -> Set Discount -> Approve Campaign -> Publish Offer

## Dashboard Statistics

- Total Orders
- Sales Revenue
- Pending Returns
- Active Customers

## Unique Domain Features

- Process Order: Process Order for affiliate tracking with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for affiliate tracking with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for affiliate tracking with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Process Order, Handle Return, Update Store Offer
