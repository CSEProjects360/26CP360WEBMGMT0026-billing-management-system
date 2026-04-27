# Billing Management System Project Report

Generated on 2026-04-27.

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


---

# Abstract

Billing Management System is developed to simplify and digitize the daily operations of a billing management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses .NET C# to expose REST APIs documented through Swagger. MySQL stores structured data such as Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries and configured domain workflows.

The project includes seed data based on customers with billing profiles, contact details, and payment terms, billing staff and account owners, and Create Invoice, Record Payment, Close Audit Entry. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the billing domain often manage Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Billing Accounts takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Create Invoice and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Billing Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries in a structured and reliable way.


---

# Objectives

The main objective of Billing Management System is to build a complete and easy-to-understand management system for the billing domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries using CRUD operations.
- Store all project data in MySQL.
- Provide dashboard statistics such as Total Invoices, Pending Payments, Monthly Expenses, and Audit Exceptions.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using .NET C#.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Billing Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Billing Management System.
- The system shall allow users to create, view, update, and delete Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries.
- The system shall support searching and filtering Billing Accounts.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- MySQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: .NET C#
- Database: MySQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Billing Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries statistics, insight panels, and domain workflow status.
- Billing Accounts: Manages billing accounts with billing account code, billing account name, billing category, finance & billing management owner, billing account status, billing account code, billing account type, billing balance.
- Billing Invoices: Manages billing invoices with billing invoice code, billing invoice name, billing category, finance & billing management owner, billing invoice status, billing invoice number, billing invoice date, billing invoice amount.
- Billing Payments: Manages billing payments with billing payment code, billing payment name, billing category, finance & billing management owner, billing payment status, billing payment number, billing payment date, billing payment status.
- Billing Expenses: Manages billing expenses with billing expense code, billing expense name, billing category, finance & billing management owner, billing expense status, billing expense number, billing expense type, billing expense amount.
- Billing Audit Entries: Tracks important actions performed in the system.
- Create Invoice: Supports workflow steps such as Select Account, Add Line Items, Apply Tax, Send Invoice.
- Record Payment: Supports workflow steps such as Match Invoice, Capture Method, Verify Amount, Mark Paid.
- Close Audit Entry: Tracks important actions performed in the system.
- Reports: Provides summary views for Billing Accounts, Billing Invoices, Billing Payments, Billing Expenses, and Billing Audit Entries and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Invoices
- Pending Payments
- Monthly Expenses
- Audit Exceptions

## Unique Domain Features

- Create Invoice: Create Invoice for billing system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for billing system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for billing system with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: customers with billing profiles, contact details, and payment terms
- People / Owners: billing staff and account owners
- Workflows: Create Invoice, Record Payment, Close Audit Entry


---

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


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Billing Accounts]
  ManageWorkflow[Run Create Invoice]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as MySQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Billing Accounts
  UI->>API: POST /api/domain/BillingAccount
  API->>DB: Save BillingAccount
  API-->>UI: Created response
```


---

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


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Invoices, Pending Payments, Monthly Expenses, and Audit Exceptions are shown |
| TC-004 | Create BillingAccount | Open Billing Accounts page and submit valid form | New BillingAccount entry is created |
| TC-005 | Edit record | Update an existing Billing Accounts item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Billing Accounts | Search by domain fields | Matching Billing Accounts are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents customers with billing profiles, contact details, and payment terms, billing staff and account owners, and Create Invoice, Record Payment, Close Audit Entry.


---

# Future Scope

Billing Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for MySQL.
- Add approval workflows for important Create Invoice actions.

## Domain-Specific Enhancements

- Create Invoice: Create Invoice for billing system with clear steps, ownership, and audit-ready status updates.
- Record Payment: Record Payment for billing system with clear steps, ownership, and audit-ready status updates.
- Close Audit Entry: Close Audit Entry for billing system with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Billing Management System provides a complete full-stack management project for the billing domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Billing Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

