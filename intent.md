# SAP Login Screen

SAP-branded login screen with username, password, and SAP logo. After successful login, the user is taken to a Service Selection screen with a dropdown labelled "Select Service" offering two options: "Company code deletion" and "Cost Center Rename".

## Business challenge

Build a login screen featuring username and password input fields with the SAP logo, following SAP UI design guidelines for BTP-hosted applications. Upon successful login, navigate to a service selection screen where users can choose a service from a dropdown menu.

## Business Architecture (RBA)

### End-to-End Process

Governance (Identity & Access Management)

### Process Hierarchy

```
Governance
└── Manage Governance, Risk and Compliance
    └── Manage Identity and Access Governance (BPS-399)
        └── Manage authentication
    └── Manage Cybersecurity, Data Protection and Privacy (BPS-400)
        └── Manage data protection
```

### Summary

A login screen maps to SAP's Identity and Access Governance sub-process, specifically the authentication management activity within the Governance E2E process.

## Fit Gap Analysis

| Requirement (business)         | Standard asset(s) found            | API ORD ID | MCP Server ORD ID | Gap? | Notes / assumptions |
| ------------------------------ | ---------------------------------- | ---------- | ----------------- | ---- | ------------------- |
| Username/password login UI     | SAP Cloud Identity Services (IAS)  | —          | —                 | No   | Custom React UI wrapping SAP IAS auth flow |
| SAP branding / logo display    | SAP UI5 Web Components             | —          | —                 | No   | SAP logo and Horizon theme available |
| Authentication endpoint        | SAP Cloud Identity Services        | —          | —                 | No   | IAS handles credential validation |

### Key findings
- The login screen is a frontend UI artifact; no custom backend logic required beyond delegating to SAP IAS.
- SAP UI5 Web Components (React) provide SAP Horizon-compliant design out of the box.
- SAP logo is available as an official SVG asset from SAP's brand portal.
- A BTP Extension (React + optional CAP) is the appropriate build target for this UI.
- SAP Cloud Identity Services covers authentication management; no gap identified.

## Recommendations

### SAP-Branded Login Screen as BTP Frontend Extension

#### Executive Summary

React login UI with SAP logo using SAP UI5 Web Components + Horizon theme.

#### Recommended Solution

A React-based login page using SAP UI5 Web Components for React, styled with the SAP Horizon theme. The page includes the official SAP logo, a username input, a password input, and a login button. The UI is deployed as a BTP static site or embedded in a CAP application.

#### Recommended solution category

BTP Extension

#### Intent fit
85%
