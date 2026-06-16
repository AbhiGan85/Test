import { useState } from 'react'
import '@ui5/webcomponents-react/dist/Assets'
import {
  FlexBox,
  Card,
  Input,
  Button,
  Label,
  Text,
} from '@ui5/webcomponents-react'
import ServiceSelection from './ServiceSelection'
import './App.css'

// SAP Logo as inline SVG (official SAP corporate logo)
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

export default function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  // Controls which screen is shown: 'login' | 'service-selection'
  const [screen, setScreen] = useState('login')
  const [loggedInUser, setLoggedInUser] = useState('')

  function handleLogin() {
    let valid = true

    if (!username.trim()) {
      setUsernameError('Username is required.')
      valid = false
    } else {
      setUsernameError('')
    }

    if (!password.trim()) {
      setPasswordError('Password is required.')
      valid = false
    } else {
      setPasswordError('')
    }

    if (!valid) return

    // Successful login — navigate to Service Selection screen
    setLoggedInUser(username)
    setScreen('service-selection')
  }

  // ── Service Selection screen ──────────────────────────────────────────────
  if (screen === 'service-selection') {
    return <ServiceSelection username={loggedInUser} />
  }

  // ── Login screen ─────────────────────────────────────────────────────────
  return (
    <div className="login-page">
      <Card className="login-card">
        <FlexBox
          direction="Column"
          alignItems="Center"
          style={{ padding: '2.5rem 2rem', gap: '1.25rem' }}
        >
          {/* SAP Logo */}
          <SapLogo />

          {/* Title */}
          <Text className="login-title">Sign In</Text>
          <Text className="login-subtitle">
            Sign in to your SAP account
          </Text>

          {/* Username */}
          <div className="field-group">
            <Label for="username-input" required>
              Username
            </Label>
            <Input
              id="username-input"
              placeholder="Enter your username"
              value={username}
              valueState={usernameError ? 'Negative' : 'None'}
              onInput={(e) => setUsername(e.target.value)}
              style={{ width: '100%' }}
            >
              {usernameError && (
                <div slot="valueStateMessage">{usernameError}</div>
              )}
            </Input>
            {usernameError && (
              <span className="field-error">{usernameError}</span>
            )}
          </div>

          {/* Password */}
          <div className="field-group">
            <Label for="password-input" required>
              Password
            </Label>
            <Input
              id="password-input"
              placeholder="Enter your password"
              type="Password"
              value={password}
              valueState={passwordError ? 'Negative' : 'None'}
              onInput={(e) => setPassword(e.target.value)}
              style={{ width: '100%' }}
            >
              {passwordError && (
                <div slot="valueStateMessage">{passwordError}</div>
              )}
            </Input>
            {passwordError && (
              <span className="field-error">{passwordError}</span>
            )}
          </div>

          {/* Login Button */}
          <Button
            design="Emphasized"
            onClick={handleLogin}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            Log In
          </Button>

          {/* Forgot password link */}
          <a href="#" className="forgot-link">
            Forgot password?
          </a>
        </FlexBox>
      </Card>
    </div>
  )
}
