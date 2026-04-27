# Activity Diagram

```mermaid
flowchart TD
  Start([Start]) --> Login[Login]
  Login --> Valid{Valid user?}
  Valid -- No --> Error[Show error]
  Error --> Login
  Valid -- Yes --> Dashboard[Open dashboard]
  Dashboard --> Manage[Manage Billing Accounts]
  Manage --> Workflow[Run Create Invoice]
  Workflow --> Report[View reports]
  Report --> Logout[Logout]
  Logout --> End([End])
```
