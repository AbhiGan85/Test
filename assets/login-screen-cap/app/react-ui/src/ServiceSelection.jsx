import { useState } from 'react'
import {
  FlexBox,
  Card,
  Label,
  Select,
  Option,
  Text,
} from '@ui5/webcomponents-react'

// SAP Logo (reused from login screen)
function SapLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 32"
      aria-label="SAP Logo"
      className="sap-logo"
    >
      <rect width="64" height="32" rx="4" fill="#0070F2" />
      <text
        x="32"
        y="23"
        textAnchor="middle"
        fontFamily="'72', Arial, sans-serif"
        fontWeight="bold"
        fontSize="20"
        fill="#FFFFFF"
        letterSpacing="1"
      >
        SAP
      </text>
    </svg>
  )
}

const SERVICES = [
  { key: 'company-code-deletion', label: 'Company code deletion' },
  { key: 'cost-center-rename',    label: 'Cost Center Rename' },
]

export default function ServiceSelection({ username }) {
  const [selectedService, setSelectedService] = useState('')

  function handleSelectionChange(e) {
    const value = e.detail.selectedOption.dataset.id
    setSelectedService(value)
    console.log('Selected service:', value)
  }

  return (
    <div className="login-page">
      <Card className="login-card">
        <FlexBox
          direction="Column"
          alignItems="Center"
          style={{ padding: '2.5rem 2rem', gap: '1.5rem' }}
        >
          {/* SAP Logo */}
          <SapLogo />

          {/* Welcome heading */}
          <Text className="login-title">Welcome{username ? `, ${username}` : ''}!</Text>
          <Text className="login-subtitle">
            Please select a service to continue.
          </Text>

          {/* Service dropdown */}
          <div className="field-group" style={{ width: '100%' }}>
            <Label for="service-select" required>
              Select Service
            </Label>
            <Select
              id="service-select"
              onChange={handleSelectionChange}
              style={{ width: '100%' }}
            >
              <Option data-id="" selected={selectedService === ''} disabled>
                -- Choose a service --
              </Option>
              {SERVICES.map((svc) => (
                <Option
                  key={svc.key}
                  data-id={svc.key}
                  selected={selectedService === svc.key}
                >
                  {svc.label}
                </Option>
              ))}
            </Select>
          </div>

          {/* Selected service feedback */}
          {selectedService && (
            <Text className="login-success">
              Selected:&nbsp;
              {SERVICES.find((s) => s.key === selectedService)?.label}
            </Text>
          )}
        </FlexBox>
      </Card>
    </div>
  )
}
