# ER Diagram

This ER diagram describes the main database relationships for Billing Management System.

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

The data model includes users, roles, audit logs, and domain collections for Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, Billing Audit Entries. Key fields include Billing Accounts with Billing Account Code, Billing Account Name, Billing Category, Finance & Billing Management Owner, Billing Account Status, Billing Account Code, Billing Account Type, Billing Balance; Billing Invoices with Billing Invoice Code, Billing Invoice Name, Billing Category, Finance & Billing Management Owner, Billing Invoice Status, Billing Invoice Number, Billing Invoice Date, Billing Invoice Amount; Billing Payments with Billing Payment Code, Billing Payment Name, Billing Category, Finance & Billing Management Owner, Billing Payment Status, Billing Payment Number, Billing Payment Date, Billing Payment Status; Billing Expenses with Billing Expense Code, Billing Expense Name, Billing Category, Finance & Billing Management Owner, Billing Expense Status, Billing Expense Number, Billing Expense Type, Billing Expense Amount; Billing Audit Entries with Billing AuditEntry Code, Billing AuditEntry Name, Billing Category, Finance & Billing Management Owner, Billing AuditEntry Status, Billing Audit Number, Billing Audit Period, Billing Risk Level.

## Entity Field Summary

- Billing Accounts: Billing Account Code, Billing Account Name, Billing Category, Finance & Billing Management Owner, Billing Account Status, Billing Account Code, Billing Account Type, Billing Balance
- Billing Invoices: Billing Invoice Code, Billing Invoice Name, Billing Category, Finance & Billing Management Owner, Billing Invoice Status, Billing Invoice Number, Billing Invoice Date, Billing Invoice Amount
- Billing Payments: Billing Payment Code, Billing Payment Name, Billing Category, Finance & Billing Management Owner, Billing Payment Status, Billing Payment Number, Billing Payment Date, Billing Payment Status
- Billing Expenses: Billing Expense Code, Billing Expense Name, Billing Category, Finance & Billing Management Owner, Billing Expense Status, Billing Expense Number, Billing Expense Type, Billing Expense Amount
- Billing Audit Entries: Billing AuditEntry Code, Billing AuditEntry Name, Billing Category, Finance & Billing Management Owner, Billing AuditEntry Status, Billing Audit Number, Billing Audit Period, Billing Risk Level
