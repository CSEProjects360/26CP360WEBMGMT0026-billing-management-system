# Synopsis

## Project Title

Billing Management System

## Project Category

Finance / Billing

## Synopsis

Billing Management System is a web-based management system designed to help users manage Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the billing domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Create Invoice: Create Invoice for billing system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for billing system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for billing system with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Billing Accounts
- Billing Invoices
- Billing Payments
- Billing Expenses
- Billing Audit Entries
- Create Invoice
- Record Payment
- Close Audit Entry
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: .NET C#
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Billing Accounts: Billing Account Code, Billing Account Name, Billing Category, Finance & Billing Management Owner, Billing Account Status, Billing Account Code, Billing Account Type, Billing Balance
- Billing Invoices: Billing Invoice Code, Billing Invoice Name, Billing Category, Finance & Billing Management Owner, Billing Invoice Status, Billing Invoice Number, Billing Invoice Date, Billing Invoice Amount
- Billing Payments: Billing Payment Code, Billing Payment Name, Billing Category, Finance & Billing Management Owner, Billing Payment Status, Billing Payment Number, Billing Payment Date, Billing Payment Status
- Billing Expenses: Billing Expense Code, Billing Expense Name, Billing Category, Finance & Billing Management Owner, Billing Expense Status, Billing Expense Number, Billing Expense Type, Billing Expense Amount
- Billing Audit Entries: Billing AuditEntry Code, Billing AuditEntry Name, Billing Category, Finance & Billing Management Owner, Billing AuditEntry Status, Billing Audit Number, Billing Audit Period, Billing Risk Level

## Domain Workflows

- Create Invoice: Select Account -> Add Line Items -> Apply Tax -> Send Invoice
- Record Payment: Match Invoice -> Capture Method -> Verify Amount -> Mark Paid
- Close Audit Entry: Review Transaction -> Assign Risk -> Add Notes -> Close Audit

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
