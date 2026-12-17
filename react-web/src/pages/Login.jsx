import { Button, IconButton, InputAdornment, TextField } from '@mui/material'
import { useState } from 'react'
import {
  ArrowRight,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  Fingerprint,
} from 'lucide-react'
import Brand from '../components/Brand'
import '../css/Login.css'
export default function Login({ enter }) {
  const [visible, show] = useState(false)
  return (
    <div className="login">
      <div className="intro">
        <Brand />
        <p>Products, stock levels and movement history.</p>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          enter(event.currentTarget.email.value)
        }}
      >
        <h1>Sign in</h1>
        <TextField
          label="Email"
          required
          type="email"
          name="email"
          placeholder="srijon@example.com"
          autoComplete="off"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Mail />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Password"
          required
          type={visible ? 'text' : 'password'}
          autoComplete="off"
          slotProps={{
            htmlInput: { pattern: '.*\\S.*' },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockKeyhole />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => show(!visible)}
                  >
                    {visible ? <EyeOff /> : <Eye />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <Button type="submit" variant="contained" endIcon={<ArrowRight />}>
          Sign in
        </Button>
        <div className="divider">Demo access</div>
        <Button
          variant="outlined"
          type="button"
          className="demo"
          onClick={() => enter('srijon@example.com')}
        >
          <Fingerprint /> Open demo
        </Button>
        <p>
          Use sample credentials only. This demo does not authenticate accounts.
        </p>
      </form>
    </div>
  )
}
