# Specification: login-screen-cap

> **Guidelines**: Read [guidelines.md](../guidelines.md) and [guidelines-cap.md](../guidelines-cap.md) before executing ANY tasks below. Follow all constraints described there throughout execution.

## Basic Setup

- [x] Read the project input (`product-requirements-document.md`, `intent.md`)
- [x] Invoke the `cap-development` skill from `assets/login-screen-cap/` to set up the CAP project structure
- [x] Install dependencies (`npm install`), validate the project starts (`cds watch`) and responds

## Login Screen UI

- [x] Create a React frontend inside `assets/login-screen-cap/app/login/` using SAP UI5 Web Components for React
- [x] Install `@ui5/webcomponents-react` and `@ui5/webcomponents-fiori` dependencies
- [x] Display the official SAP logo (SVG) prominently at the top of the login card
- [x] Add a username input field (labelled "Username") using `<Input>` from `@ui5/webcomponents-react`
- [x] Add a password input field (labelled "Password", type `Password`) using `<Input>` from `@ui5/webcomponents-react`
- [x] Add a "Log In" button using `<Button>` with `design="Emphasized"` from `@ui5/webcomponents-react`
- [x] Apply SAP Horizon theme by importing `@ui5/webcomponents-react/dist/Assets` and setting `data-sap-theme="sap_horizon"` on the HTML element
- [x] Center the login card vertically and horizontally on the page using CSS Flexbox
- [x] Apply a subtle background color (`#f2f4f7`) consistent with SAP Horizon login page style
- [x] Implement form submission handler: on click of "Log In", log the submission event
- [x] Add basic client-side validation: show an error message if username or password is empty on submit
- [x] Ensure the login form is responsive (works on desktop and tablet viewports)

## CAP Backend (Minimal)

- [x] Define a minimal CDS service `LoginService` in `srv/login-service.cds`
- [x] Serve the React UI as static files under the CAP app

## Service Selection Screen (Post-Login)

- [x] Create a `ServiceSelection` React component inside `assets/login-screen-cap/app/login/src/ServiceSelection.jsx` (or `.tsx`)
- [x] The component renders a full-page card/panel with a heading (e.g. "Welcome") using SAP UI5 Web Components
- [x] Add a `<Select>` component from `@ui5/webcomponents-react` with a visible label **"Select Service"**
- [x] Populate the `<Select>` with exactly two `<Option>` items:
  - `"Company code deletion"`
  - `"Cost Center Rename"`
- [x] Wire the login form's "Log In" button: on successful validation (non-empty username & password), navigate/render the `ServiceSelection` screen instead of the login form (use React state or React Router)
- [x] The selected service value must be captured and logged (or displayed) when the user changes the dropdown selection
- [x] Apply SAP Horizon theme and consistent styling (same background, card layout) as the login screen

## Validation

- [x] Run `cds compile srv/` to validate CDS models compile without errors
- [x] Run `cds watch` and confirm the service starts and the login page is accessible in the browser
- [x] Visually confirm: SAP logo visible, username/password fields present, Log In button present, Horizon theme applied
- [x] Test empty-submit validation: submitting with empty fields shows error message
- [x] Test successful login flow: entering valid credentials and clicking "Log In" navigates to the Service Selection screen
- [x] Confirm the "Select Service" dropdown is visible with both options: "Company code deletion" and "Cost Center Rename"
- [x] Confirm selecting each option captures the correct value
