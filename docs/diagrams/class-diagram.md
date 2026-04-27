# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class BillingAccount {
    +accountCode
    +name
    +category
    +ownerName
    +status
    +accountCode
  }
  class BillingInvoice {
    +invoiceCode
    +name
    +category
    +ownerName
    +status
    +invoiceNo
  }
  class BillingPayment {
    +paymentCode
    +name
    +category
    +ownerName
    +status
    +paymentNo
  }
  class BillingExpense {
    +expenseCode
    +name
    +category
    +ownerName
    +status
    +expenseNo
  }
  class BillingAuditEntry {
    +auditEntryCode
    +name
    +category
    +ownerName
    +status
    +auditNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  BillingAccount --> BillingInvoice
  BillingAccount --> BillingPayment
  BillingAccount --> BillingExpense
  BillingAccount --> BillingAuditEntry
  User --> AuditLog
```
