# API Documentation

The backend exposes REST APIs for Billing Management System. Swagger documentation is available at:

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
| GET | `/api/domain/BillingAccount` | List Billing Accounts |
| POST | `/api/domain/BillingAccount` | Create Billing Accounts entry |
| GET | `/api/domain/BillingInvoice` | List Billing Invoices |
| POST | `/api/domain/BillingInvoice` | Create Billing Invoices entry |
| GET | `/api/domain/BillingPayment` | List Billing Payments |
| POST | `/api/domain/BillingPayment` | Create Billing Payments entry |
| GET | `/api/domain/BillingExpense` | List Billing Expenses |
| POST | `/api/domain/BillingExpense` | Create Billing Expenses entry |
| GET | `/api/domain/BillingAuditEntry` | List Billing Audit Entries |
| POST | `/api/domain/BillingAuditEntry` | Create Billing Audit Entries entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
