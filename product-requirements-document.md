# Product Requirements Document (PRD)

**Title:** SAP Login Screen  
**Date:** 2026-06-10  
**Owner:** Project Team  
**Solution Category:** BTP Extension

## Product Purpose & Value Proposition

**Elevator Pitch:**  
A clean, SAP-branded login screen providing users with a familiar, trustworthy entry point to SAP BTP applications, featuring the SAP logo and standard username/password authentication.

**Business Need:**  
Applications hosted on SAP BTP require a branded, professional login experience aligned with SAP Horizon design guidelines to establish user trust and consistent visual identity.

**Product Objectives:**
1. Deliver a fully functional SAP-branded login page with username, password, and SAP logo.
2. Ensure visual alignment with SAP Horizon theme and UI5 Web Components standards.
3. Provide a responsive, accessible login UI deployable on SAP BTP.

## Requirements

### Must-Have Requirements

**R1**: SAP Logo Display

- **User Story**: As a user, I need to see the SAP logo on the login screen so that I know I am accessing an official SAP application.
- **Acceptance Criteria**:
  - Given the login page loads, the SAP logo is displayed prominently at the top.
- **Priority Rank**: 1

**R2**: Username Input Field

- **User Story**: As a user, I need a clearly labelled username input field so that I can enter my credentials.
- **Acceptance Criteria**:
  - Given the login page is rendered, a username text input with label "Username" or "Email" is visible and focusable.
- **Priority Rank**: 2

**R3**: Password Input Field

- **User Story**: As a user, I need a password input field that masks my input so that my credentials are kept secure.
- **Acceptance Criteria**:
  - Given the login page is rendered, a password input (type=password) with label "Password" is visible; text is masked.
- **Priority Rank**: 3

**R4**: Login Button

- **User Story**: As a user, I need a Login button so that I can submit my credentials.
- **Acceptance Criteria**:
  - Given valid input, clicking "Log In" submits the form.
- **Priority Rank**: 4

**R5**: SAP Horizon Theme Styling

- **User Story**: As a user, I need the page to look consistent with SAP applications so that I feel confident in the product.
- **Acceptance Criteria**:
  - The page uses SAP UI5 Web Components with the Horizon theme; colors, fonts, and spacing match SAP Horizon guidelines.
- **Priority Rank**: 5

**R6**: Service Selection Screen (Post-Login)

- **User Story**: As a user, after I successfully log in, I need to see a service selection screen so that I can choose the operation I want to perform.
- **Acceptance Criteria**:
  - Given a successful login, the user is navigated to a new screen.
  - The screen displays a dropdown labelled **"Select Service"**.
  - The dropdown contains exactly two options: **"Company code deletion"** and **"Cost Center Rename"**.
  - The selected service value is accessible for further action/navigation.
- **Priority Rank**: 6

## Solution Architecture

**Architecture Overview:**  
A React single-page application using SAP UI5 Web Components for React, styled with the SAP Horizon theme. Deployed as a static frontend on SAP BTP (HTML5 Application Repository or embedded in a CAP app).

**Key Components:**

- **React Login Page**: Main UI component with SAP logo, username field, password field, and login button.
- **SAP UI5 Web Components for React**: Provides Horizon-themed UI primitives (Input, Button, Card).
- **SAP BTP Hosting**: Static site deployment via SAP BTP HTML5 Application Repository or CAP backend.

**Integration Points:**

- SAP Cloud Identity Services (IAS) — authentication endpoint for credential validation (future integration; form submission wired to IAS login endpoint).
