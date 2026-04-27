window.PROJECT_CONFIG = {
  "projectName": "billing-management-system",
  "displayName": "Billing System",
  "shortDescription": "Billing System for finance & billing workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready billing system generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Finance Admin",
    "Accountant",
    "Auditor",
    "Manager"
  ],
  "useCases": [
    "Manage billing accounts for Billing System",
    "Track billing invoices and operational ownership",
    "Run create invoice workflow",
    "Generate billing reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "BadgeDollarSign",
    "heroTitle": "Billing System Workspace",
    "heroSubtitle": "Billing System workspace for billing accounts, billing invoices, billing payments, billing expenses, guided workflows, reports, and audit history.",
    "vectorTitle": "Billing System vector dashboard",
    "vectorMotifs": [
      "Billing Accounts",
      "Billing Invoices",
      "Billing Payments",
      "Billing Expenses",
      "Billing Audit Entries"
    ],
    "badge": "Finance Major Project",
    "vectorStyle": "finance-vector"
  },
  "sidebarGroups": [
    {
      "group": "Finance Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "BadgeIndianRupee",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Billing Accounts",
          "icon": "Landmark",
          "route": "/billing-accounts",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Billing Invoices",
          "icon": "FileText",
          "route": "/billing-invoices",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Billing Payments",
          "icon": "CreditCard",
          "route": "/billing-payments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Billing Expenses",
          "icon": "Receipt",
          "route": "/billing-expenses",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Billing Audit Entries",
          "icon": "ShieldCheck",
          "route": "/billing-audit-entries",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Create Invoice",
          "icon": "CreditCard",
          "route": "/billing-workflows/create-invoice",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Payment",
          "icon": "CreditCard",
          "route": "/billing-workflows/record-payment",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Close Audit Entry",
          "icon": "CreditCard",
          "route": "/billing-workflows/close-audit-entry",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ChartNoAxesCombined",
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
      "name": "BillingAccount",
      "plural": "Billing Accounts",
      "route": "/billing-accounts",
      "icon": "Landmark",
      "fields": [
        {
          "name": "accountCode",
          "label": "Billing Account Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Account Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Account Status",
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
          "name": "accountCode",
          "label": "Billing Account Code",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accountType",
          "label": "Billing Account Type",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "balance",
          "label": "Billing Balance",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Billing Accounts",
        "createAction": "Add Billing Account",
        "intro": "Billing System uses billing accounts to handle billing operations with domain-specific tracking.",
        "searchPlaceholder": "Search billing accounts by code, name, category, owner, or status...",
        "emptyState": "No billing accounts have been added yet.",
        "successMessage": "Billing Account saved successfully.",
        "validationMessage": "Please enter valid billing accounts details."
      },
      "seed": [
        {
          "accountCode": "BA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Billing Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "accountType": "Billing Operations",
          "balance": "Northstar Operations Billing Account 1",
          "title": "Billing Expense Claim"
        },
        {
          "accountCode": "BA-2026-0002",
          "name": "Diya Patel",
          "category": "Billing Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "accountType": "Billing Service",
          "balance": "Greenfield Services Billing Account 2",
          "title": "Billing Payment Receipt"
        },
        {
          "accountCode": "BA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Billing Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "accountType": "Billing Review",
          "balance": "BluePeak Solutions Billing Account 3",
          "title": "Billing Budget Review"
        },
        {
          "accountCode": "BA-2026-0004",
          "name": "Ananya Rao",
          "category": "Billing Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "accountType": "Billing Support",
          "balance": "MetroCare Group Billing Account 4",
          "title": "Billing Invoice INV-204"
        },
        {
          "accountCode": "BA-2026-0005",
          "name": "Kabir Singh",
          "category": "Billing Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "accountType": "Billing Operations",
          "balance": "Sunrise Associates Billing Account 5",
          "title": "Billing Expense Claim"
        },
        {
          "accountCode": "BA-2026-0006",
          "name": "Isha Nair",
          "category": "Billing Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "accountType": "Billing Service",
          "balance": "Vertex Admin Office Billing Account 6",
          "title": "Billing Payment Receipt"
        },
        {
          "accountCode": "BA-2026-0007",
          "name": "Arjun Verma",
          "category": "Billing Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "accountType": "Billing Review",
          "balance": "PrimeWorks Hub Billing Account 7",
          "title": "Billing Budget Review"
        },
        {
          "accountCode": "BA-2026-0008",
          "name": "Meera Iyer",
          "category": "Billing Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "accountType": "Billing Support",
          "balance": "SilverLine Center Billing Account 8",
          "title": "Billing Invoice INV-204"
        },
        {
          "accountCode": "BA-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Billing Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "accountType": "Billing Operations",
          "balance": "NovaLink Services Billing Account 9",
          "title": "Billing Expense Claim"
        },
        {
          "accountCode": "BA-2026-0010",
          "name": "Sara Khan",
          "category": "Billing Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "accountType": "Billing Service",
          "balance": "CedarPoint Unit Billing Account 10",
          "title": "Billing Payment Receipt"
        }
      ]
    },
    {
      "name": "BillingInvoice",
      "plural": "Billing Invoices",
      "route": "/billing-invoices",
      "icon": "FileText",
      "fields": [
        {
          "name": "invoiceCode",
          "label": "Billing Invoice Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Invoice Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Invoice Status",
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
          "name": "invoiceNo",
          "label": "Billing Invoice Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "invoiceDate",
          "label": "Billing Invoice Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Billing Invoice Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Billing Invoices",
        "createAction": "Manage Billing Invoice",
        "intro": "Billing System uses billing invoices to handle billing operations with domain-specific tracking.",
        "searchPlaceholder": "Search billing invoices by code, name, category, owner, or status...",
        "emptyState": "No billing invoices have been added yet.",
        "successMessage": "Billing Invoice saved successfully.",
        "validationMessage": "Please enter valid billing invoices details."
      },
      "seed": [
        {
          "invoiceCode": "BI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Billing Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "invoiceNo": "BI-2026-0001",
          "invoiceDate": "2026-05-01",
          "amount": 1250,
          "title": "Billing Expense Claim"
        },
        {
          "invoiceCode": "BI-2026-0002",
          "name": "Diya Patel",
          "category": "Billing Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "invoiceNo": "BI-2026-0002",
          "invoiceDate": "2026-05-02",
          "amount": 2500,
          "title": "Billing Payment Receipt"
        },
        {
          "invoiceCode": "BI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Billing Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "invoiceNo": "BI-2026-0003",
          "invoiceDate": "2026-05-03",
          "amount": 3750,
          "title": "Billing Budget Review"
        },
        {
          "invoiceCode": "BI-2026-0004",
          "name": "Ananya Rao",
          "category": "Billing Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "invoiceNo": "BI-2026-0004",
          "invoiceDate": "2026-05-04",
          "amount": 5000,
          "title": "Billing Invoice INV-204"
        },
        {
          "invoiceCode": "BI-2026-0005",
          "name": "Kabir Singh",
          "category": "Billing Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "invoiceNo": "BI-2026-0005",
          "invoiceDate": "2026-05-05",
          "amount": 6250,
          "title": "Billing Expense Claim"
        },
        {
          "invoiceCode": "BI-2026-0006",
          "name": "Isha Nair",
          "category": "Billing Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "invoiceNo": "BI-2026-0006",
          "invoiceDate": "2026-05-06",
          "amount": 7500,
          "title": "Billing Payment Receipt"
        }
      ]
    },
    {
      "name": "BillingPayment",
      "plural": "Billing Payments",
      "route": "/billing-payments",
      "icon": "CreditCard",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Billing Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Payment Status",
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
          "label": "Billing Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentDate",
          "label": "Billing Payment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Billing Payment Status",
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
        "title": "Billing Payments",
        "createAction": "Manage Billing Payment",
        "intro": "Billing System uses billing payments to handle billing operations with domain-specific tracking.",
        "searchPlaceholder": "Search billing payments by code, name, category, owner, or status...",
        "emptyState": "No billing payments have been added yet.",
        "successMessage": "Billing Payment saved successfully.",
        "validationMessage": "Please enter valid billing payments details."
      },
      "seed": [
        {
          "paymentCode": "BP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Billing Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "paymentNo": "BP-2026-0001",
          "paymentDate": "2026-05-01",
          "paymentStatus": "Active",
          "title": "Billing Expense Claim"
        },
        {
          "paymentCode": "BP-2026-0002",
          "name": "Diya Patel",
          "category": "Billing Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "paymentNo": "BP-2026-0002",
          "paymentDate": "2026-05-02",
          "paymentStatus": "Pending Review",
          "title": "Billing Payment Receipt"
        },
        {
          "paymentCode": "BP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Billing Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "paymentNo": "BP-2026-0003",
          "paymentDate": "2026-05-03",
          "paymentStatus": "Approved",
          "title": "Billing Budget Review"
        },
        {
          "paymentCode": "BP-2026-0004",
          "name": "Ananya Rao",
          "category": "Billing Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "paymentNo": "BP-2026-0004",
          "paymentDate": "2026-05-04",
          "paymentStatus": "In Progress",
          "title": "Billing Invoice INV-204"
        },
        {
          "paymentCode": "BP-2026-0005",
          "name": "Kabir Singh",
          "category": "Billing Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "paymentNo": "BP-2026-0005",
          "paymentDate": "2026-05-05",
          "paymentStatus": "Closed",
          "title": "Billing Expense Claim"
        },
        {
          "paymentCode": "BP-2026-0006",
          "name": "Isha Nair",
          "category": "Billing Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "paymentNo": "BP-2026-0006",
          "paymentDate": "2026-05-06",
          "paymentStatus": "Escalated",
          "title": "Billing Payment Receipt"
        }
      ]
    },
    {
      "name": "BillingExpense",
      "plural": "Billing Expenses",
      "route": "/billing-expenses",
      "icon": "Receipt",
      "fields": [
        {
          "name": "expenseCode",
          "label": "Billing Expense Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Expense Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Expense Status",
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
          "name": "expenseNo",
          "label": "Billing Expense Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "expenseType",
          "label": "Billing Expense Type",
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
          "name": "amount",
          "label": "Billing Expense Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Billing Expenses",
        "createAction": "Manage Billing Expense",
        "intro": "Billing System uses billing expenses to handle billing operations with domain-specific tracking.",
        "searchPlaceholder": "Search billing expenses by code, name, category, owner, or status...",
        "emptyState": "No billing expenses have been added yet.",
        "successMessage": "Billing Expense saved successfully.",
        "validationMessage": "Please enter valid billing expenses details."
      },
      "seed": [
        {
          "expenseCode": "BE-2026-0001",
          "name": "Aarav Sharma",
          "category": "Billing Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "expenseNo": "BE-2026-0001",
          "expenseType": "Billing Operations",
          "amount": 1250,
          "title": "Billing Expense Claim"
        },
        {
          "expenseCode": "BE-2026-0002",
          "name": "Diya Patel",
          "category": "Billing Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "expenseNo": "BE-2026-0002",
          "expenseType": "Billing Service",
          "amount": 2500,
          "title": "Billing Payment Receipt"
        },
        {
          "expenseCode": "BE-2026-0003",
          "name": "Rohan Mehta",
          "category": "Billing Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "expenseNo": "BE-2026-0003",
          "expenseType": "Billing Review",
          "amount": 3750,
          "title": "Billing Budget Review"
        },
        {
          "expenseCode": "BE-2026-0004",
          "name": "Ananya Rao",
          "category": "Billing Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "expenseNo": "BE-2026-0004",
          "expenseType": "Billing Support",
          "amount": 5000,
          "title": "Billing Invoice INV-204"
        },
        {
          "expenseCode": "BE-2026-0005",
          "name": "Kabir Singh",
          "category": "Billing Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "expenseNo": "BE-2026-0005",
          "expenseType": "Billing Operations",
          "amount": 6250,
          "title": "Billing Expense Claim"
        },
        {
          "expenseCode": "BE-2026-0006",
          "name": "Isha Nair",
          "category": "Billing Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "expenseNo": "BE-2026-0006",
          "expenseType": "Billing Service",
          "amount": 7500,
          "title": "Billing Payment Receipt"
        }
      ]
    },
    {
      "name": "BillingAuditEntry",
      "plural": "Billing Audit Entries",
      "route": "/billing-audit-entries",
      "icon": "ShieldCheck",
      "fields": [
        {
          "name": "auditEntryCode",
          "label": "Billing AuditEntry Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing AuditEntry Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing AuditEntry Status",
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
          "name": "auditNo",
          "label": "Billing Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "period",
          "label": "Billing Audit Period",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "riskLevel",
          "label": "Billing Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Billing Audit Entries",
        "createAction": "Manage Billing AuditEntry",
        "intro": "Billing System uses billing audit entries to handle billing operations with domain-specific tracking.",
        "searchPlaceholder": "Search billing audit entries by code, name, category, owner, or status...",
        "emptyState": "No billing audit entries have been added yet.",
        "successMessage": "Billing Audit Entry saved successfully.",
        "validationMessage": "Please enter valid billing audit entries details."
      },
      "seed": [
        {
          "auditEntryCode": "BAE-2026-0001",
          "name": "Aarav Sharma",
          "category": "Billing Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "auditNo": "BAE-2026-0001",
          "period": "Northstar Operations Billing Audit Entry 1",
          "riskLevel": "High",
          "title": "Billing Expense Claim"
        },
        {
          "auditEntryCode": "BAE-2026-0002",
          "name": "Diya Patel",
          "category": "Billing Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "auditNo": "BAE-2026-0002",
          "period": "Greenfield Services Billing Audit Entry 2",
          "riskLevel": "Medium",
          "title": "Billing Payment Receipt"
        },
        {
          "auditEntryCode": "BAE-2026-0003",
          "name": "Rohan Mehta",
          "category": "Billing Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "auditNo": "BAE-2026-0003",
          "period": "BluePeak Solutions Billing Audit Entry 3",
          "riskLevel": "Low",
          "title": "Billing Budget Review"
        },
        {
          "auditEntryCode": "BAE-2026-0004",
          "name": "Ananya Rao",
          "category": "Billing Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "auditNo": "BAE-2026-0004",
          "period": "MetroCare Group Billing Audit Entry 4",
          "riskLevel": "Critical",
          "title": "Billing Invoice INV-204"
        },
        {
          "auditEntryCode": "BAE-2026-0005",
          "name": "Kabir Singh",
          "category": "Billing Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "auditNo": "BAE-2026-0005",
          "period": "Sunrise Associates Billing Audit Entry 5",
          "riskLevel": "High",
          "title": "Billing Expense Claim"
        },
        {
          "auditEntryCode": "BAE-2026-0006",
          "name": "Isha Nair",
          "category": "Billing Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "auditNo": "BAE-2026-0006",
          "period": "Vertex Admin Office Billing Audit Entry 6",
          "riskLevel": "Medium",
          "title": "Billing Payment Receipt"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "CreateInvoice",
      "label": "Create Invoice",
      "description": "Create Invoice for billing system with clear steps, ownership, and audit-ready status updates.",
      "route": "/billing-workflows/create-invoice",
      "steps": [
        "Select Account",
        "Add Line Items",
        "Apply Tax",
        "Send Invoice"
      ],
      "actions": [
        "Select Account",
        "Add Line Items",
        "Apply Tax",
        "Send Invoice"
      ],
      "serviceMethod": "createInvoice",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordPayment",
      "label": "Record Payment",
      "description": "Record Payment for billing system with clear steps, ownership, and audit-ready status updates.",
      "route": "/billing-workflows/record-payment",
      "steps": [
        "Match Invoice",
        "Capture Method",
        "Verify Amount",
        "Mark Paid"
      ],
      "actions": [
        "Match Invoice",
        "Capture Method",
        "Verify Amount",
        "Mark Paid"
      ],
      "serviceMethod": "recordPayment",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "CloseAuditEntry",
      "label": "Close Audit Entry",
      "description": "Close Audit Entry for billing system with clear steps, ownership, and audit-ready status updates.",
      "route": "/billing-workflows/close-audit-entry",
      "steps": [
        "Review Transaction",
        "Assign Risk",
        "Add Notes",
        "Close Audit"
      ],
      "actions": [
        "Review Transaction",
        "Assign Risk",
        "Add Notes",
        "Close Audit"
      ],
      "serviceMethod": "closeAuditEntry",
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
    "accent": "finance-billing",
    "sidebarTitle": "Billing System for finance & billing workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "billing-management-system",
    "displayName": "Billing System",
    "domain": "finance-billing",
    "designTemplateId": "finance-sidebar-ops",
    "designTemplateName": "Billing System Sidebar Ops",
    "style": "finance-major-project",
    "styleDescription": "Billing System layout with finance-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#047857",
      "accent": "#f97316",
      "background": "#f7fee7",
      "surface": "#ffffff",
      "muted": "#dcfce7",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "finance-vector",
    "vectorFamily": "finance-billing",
    "illustration": {
      "title": "Billing System visual",
      "motifs": [
        "Billing Accounts",
        "Billing Invoices",
        "Billing Payments",
        "Billing Expenses"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Billing System Command Center",
  "dashboardIntro": "Billing System shows billing accounts, billing invoices, billing payments, billing expenses, workflows, alerts, and reports.",
  "workflowPanelTitle": "Billing System Workflow Board",
  "tableSearchPlaceholder": "Search billing accounts, billing invoices, billing payments...",
  "emptyState": "No billing accounts found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "BadgeIndianRupee",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-accounts",
      "label": "Billing Accounts",
      "icon": "Landmark",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-invoices",
      "label": "Billing Invoices",
      "icon": "FileText",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-payments",
      "label": "Billing Payments",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-expenses",
      "label": "Billing Expenses",
      "icon": "Receipt",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-audit-entries",
      "label": "Billing Audit Entries",
      "icon": "ShieldCheck",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-workflows/create-invoice",
      "label": "Create Invoice",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-workflows/record-payment",
      "label": "Record Payment",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/billing-workflows/close-audit-entry",
      "label": "Close Audit Entry",
      "icon": "CreditCard",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ChartNoAxesCombined",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Finance Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:BillingAccount",
      "title": "Total Invoices",
      "helper": "count metric from BillingAccount",
      "sourceEntity": "BillingAccount",
      "metric": "count",
      "value": "27"
    },
    {
      "key": "domain:BillingInvoice",
      "title": "Pending Payments",
      "helper": "pendingCount metric from BillingInvoice",
      "sourceEntity": "BillingInvoice",
      "metric": "pendingCount",
      "value": "18"
    },
    {
      "key": "domain:BillingPayment",
      "title": "Monthly Expenses",
      "helper": "sumValue metric from BillingPayment",
      "sourceEntity": "BillingPayment",
      "metric": "sumValue",
      "value": "19"
    },
    {
      "key": "domain:BillingExpense",
      "title": "Audit Exceptions",
      "helper": "todayCount metric from BillingExpense",
      "sourceEntity": "BillingExpense",
      "metric": "todayCount",
      "value": "23"
    }
  ],
  "domainModules": [
    {
      "title": "Billing Accounts",
      "description": "Billing Accounts module with Billing Account Code, Billing Account Name, Billing Category, Finance & Billing Management Owner.",
      "metric": "29",
      "tone": "blue"
    },
    {
      "title": "Billing Invoices",
      "description": "Billing Invoices module with Billing Invoice Code, Billing Invoice Name, Billing Category, Finance & Billing Management Owner.",
      "metric": "27",
      "tone": "emerald"
    },
    {
      "title": "Billing Payments",
      "description": "Billing Payments module with Billing Payment Code, Billing Payment Name, Billing Category, Finance & Billing Management Owner.",
      "metric": "28",
      "tone": "amber"
    },
    {
      "title": "Billing Expenses",
      "description": "Billing Expenses module with Billing Expense Code, Billing Expense Name, Billing Category, Finance & Billing Management Owner.",
      "metric": "24",
      "tone": "rose"
    },
    {
      "title": "Billing Audit Entries",
      "description": "Billing Audit Entries module with Billing AuditEntry Code, Billing AuditEntry Name, Billing Category, Finance & Billing Management Owner.",
      "metric": "27",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Account",
    "Add Line Items",
    "Apply Tax",
    "Send Invoice"
  ],
  "quickActions": [
    "Create Invoice",
    "Record Payment",
    "Close Audit Entry"
  ],
  "insightPanels": [
    {
      "title": "Create Invoice",
      "value": "21",
      "description": "Create Invoice for billing system with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Payment",
      "value": "14",
      "description": "Record Payment for billing system with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Close Audit Entry",
      "value": "9",
      "description": "Close Audit Entry for billing system with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "accountCode",
      "label": "Billing Account Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Billing Account Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Billing Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Finance & Billing Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Billing Account Status",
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
      "name": "accountCode",
      "label": "Billing Account Code",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "accountType",
      "label": "Billing Account Type",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "balance",
      "label": "Billing Balance",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "BillingAccount",
    "title": "Billing Accounts",
    "route": "/billing-accounts",
    "createAction": "Add Billing Account",
    "intro": "Billing System uses billing accounts to handle billing operations with domain-specific tracking.",
    "searchPlaceholder": "Search billing accounts by code, name, category, owner, or status...",
    "emptyState": "No billing accounts have been added yet.",
    "fields": [
      {
        "name": "accountCode",
        "label": "Billing Account Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Billing Account Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Billing Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Finance & Billing Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Billing Account Status",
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
        "name": "accountCode",
        "label": "Billing Account Code",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "accountType",
        "label": "Billing Account Type",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "balance",
        "label": "Billing Balance",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "accountCode",
        "label": "Billing Account Code"
      },
      {
        "key": "name",
        "label": "Billing Account Name"
      },
      {
        "key": "category",
        "label": "Billing Category"
      },
      {
        "key": "ownerName",
        "label": "Finance & Billing Management Owner"
      },
      {
        "key": "status",
        "label": "Billing Account Status"
      },
      {
        "key": "accountCode",
        "label": "Billing Account Code"
      },
      {
        "key": "accountType",
        "label": "Billing Account Type"
      },
      {
        "key": "balance",
        "label": "Billing Balance"
      }
    ]
  },
  "transactionPage": {
    "entityName": "BillingInvoice",
    "title": "Billing Invoices",
    "route": "/billing-invoices",
    "createAction": "Manage Billing Invoice",
    "intro": "Billing System uses billing invoices to handle billing operations with domain-specific tracking.",
    "searchPlaceholder": "Search billing invoices by code, name, category, owner, or status...",
    "emptyState": "No billing invoices have been added yet.",
    "fields": [
      {
        "name": "invoiceCode",
        "label": "Billing Invoice Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Billing Invoice Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Billing Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Finance & Billing Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Billing Invoice Status",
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
        "name": "invoiceNo",
        "label": "Billing Invoice Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "invoiceDate",
        "label": "Billing Invoice Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "amount",
        "label": "Billing Invoice Amount",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "invoiceCode",
        "label": "Billing Invoice Code"
      },
      {
        "key": "name",
        "label": "Billing Invoice Name"
      },
      {
        "key": "category",
        "label": "Billing Category"
      },
      {
        "key": "ownerName",
        "label": "Finance & Billing Management Owner"
      },
      {
        "key": "status",
        "label": "Billing Invoice Status"
      },
      {
        "key": "invoiceNo",
        "label": "Billing Invoice Number"
      },
      {
        "key": "invoiceDate",
        "label": "Billing Invoice Date"
      },
      {
        "key": "amount",
        "label": "Billing Invoice Amount"
      }
    ]
  },
  "entityPages": {
    "BillingAccount": {
      "entityName": "BillingAccount",
      "title": "Billing Accounts",
      "route": "/billing-accounts",
      "createAction": "Add Billing Account",
      "intro": "Billing System uses billing accounts to handle billing operations with domain-specific tracking.",
      "searchPlaceholder": "Search billing accounts by code, name, category, owner, or status...",
      "emptyState": "No billing accounts have been added yet.",
      "fields": [
        {
          "name": "accountCode",
          "label": "Billing Account Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Account Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Account Status",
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
          "name": "accountCode",
          "label": "Billing Account Code",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accountType",
          "label": "Billing Account Type",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "balance",
          "label": "Billing Balance",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "accountCode",
          "label": "Billing Account Code"
        },
        {
          "key": "name",
          "label": "Billing Account Name"
        },
        {
          "key": "category",
          "label": "Billing Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Billing Account Status"
        },
        {
          "key": "accountCode",
          "label": "Billing Account Code"
        },
        {
          "key": "accountType",
          "label": "Billing Account Type"
        },
        {
          "key": "balance",
          "label": "Billing Balance"
        }
      ]
    },
    "BillingInvoice": {
      "entityName": "BillingInvoice",
      "title": "Billing Invoices",
      "route": "/billing-invoices",
      "createAction": "Manage Billing Invoice",
      "intro": "Billing System uses billing invoices to handle billing operations with domain-specific tracking.",
      "searchPlaceholder": "Search billing invoices by code, name, category, owner, or status...",
      "emptyState": "No billing invoices have been added yet.",
      "fields": [
        {
          "name": "invoiceCode",
          "label": "Billing Invoice Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Invoice Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Invoice Status",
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
          "name": "invoiceNo",
          "label": "Billing Invoice Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "invoiceDate",
          "label": "Billing Invoice Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Billing Invoice Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "invoiceCode",
          "label": "Billing Invoice Code"
        },
        {
          "key": "name",
          "label": "Billing Invoice Name"
        },
        {
          "key": "category",
          "label": "Billing Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Billing Invoice Status"
        },
        {
          "key": "invoiceNo",
          "label": "Billing Invoice Number"
        },
        {
          "key": "invoiceDate",
          "label": "Billing Invoice Date"
        },
        {
          "key": "amount",
          "label": "Billing Invoice Amount"
        }
      ]
    },
    "BillingPayment": {
      "entityName": "BillingPayment",
      "title": "Billing Payments",
      "route": "/billing-payments",
      "createAction": "Manage Billing Payment",
      "intro": "Billing System uses billing payments to handle billing operations with domain-specific tracking.",
      "searchPlaceholder": "Search billing payments by code, name, category, owner, or status...",
      "emptyState": "No billing payments have been added yet.",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Billing Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Payment Status",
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
          "label": "Billing Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentDate",
          "label": "Billing Payment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Billing Payment Status",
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
          "label": "Billing Payment Code"
        },
        {
          "key": "name",
          "label": "Billing Payment Name"
        },
        {
          "key": "category",
          "label": "Billing Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Billing Payment Status"
        },
        {
          "key": "paymentNo",
          "label": "Billing Payment Number"
        },
        {
          "key": "paymentDate",
          "label": "Billing Payment Date"
        },
        {
          "key": "paymentStatus",
          "label": "Billing Payment Status"
        }
      ]
    },
    "BillingExpense": {
      "entityName": "BillingExpense",
      "title": "Billing Expenses",
      "route": "/billing-expenses",
      "createAction": "Manage Billing Expense",
      "intro": "Billing System uses billing expenses to handle billing operations with domain-specific tracking.",
      "searchPlaceholder": "Search billing expenses by code, name, category, owner, or status...",
      "emptyState": "No billing expenses have been added yet.",
      "fields": [
        {
          "name": "expenseCode",
          "label": "Billing Expense Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing Expense Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing Expense Status",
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
          "name": "expenseNo",
          "label": "Billing Expense Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "expenseType",
          "label": "Billing Expense Type",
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
          "name": "amount",
          "label": "Billing Expense Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "expenseCode",
          "label": "Billing Expense Code"
        },
        {
          "key": "name",
          "label": "Billing Expense Name"
        },
        {
          "key": "category",
          "label": "Billing Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Billing Expense Status"
        },
        {
          "key": "expenseNo",
          "label": "Billing Expense Number"
        },
        {
          "key": "expenseType",
          "label": "Billing Expense Type"
        },
        {
          "key": "amount",
          "label": "Billing Expense Amount"
        }
      ]
    },
    "BillingAuditEntry": {
      "entityName": "BillingAuditEntry",
      "title": "Billing Audit Entries",
      "route": "/billing-audit-entries",
      "createAction": "Manage Billing AuditEntry",
      "intro": "Billing System uses billing audit entries to handle billing operations with domain-specific tracking.",
      "searchPlaceholder": "Search billing audit entries by code, name, category, owner, or status...",
      "emptyState": "No billing audit entries have been added yet.",
      "fields": [
        {
          "name": "auditEntryCode",
          "label": "Billing AuditEntry Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Billing AuditEntry Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Billing Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Finance & Billing Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Billing AuditEntry Status",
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
          "name": "auditNo",
          "label": "Billing Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "period",
          "label": "Billing Audit Period",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "riskLevel",
          "label": "Billing Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "auditEntryCode",
          "label": "Billing AuditEntry Code"
        },
        {
          "key": "name",
          "label": "Billing AuditEntry Name"
        },
        {
          "key": "category",
          "label": "Billing Category"
        },
        {
          "key": "ownerName",
          "label": "Finance & Billing Management Owner"
        },
        {
          "key": "status",
          "label": "Billing AuditEntry Status"
        },
        {
          "key": "auditNo",
          "label": "Billing Audit Number"
        },
        {
          "key": "period",
          "label": "Billing Audit Period"
        },
        {
          "key": "riskLevel",
          "label": "Billing Risk Level"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready billing system generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage billing accounts for Billing System, Track billing invoices and operational ownership, Run create invoice workflow, Generate billing reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Billing System domain modelling, Finance & Billing Management CRUD and dashboard design, Billing workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Billing System needs a focused system for billing accounts, billing invoices, billing payments, billing expenses, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Billing System domain modelling",
      "Finance & Billing Management CRUD and dashboard design",
      "Billing workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
