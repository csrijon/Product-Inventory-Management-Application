import { useState } from 'react'
import {
  Button as MaterialButton,
  TextField,
  MenuItem,
  Paper,
  Typography,
  LinearProgress,
} from '@mui/material'
import '../css/ui.css'
import '../css/List.css'
import { Package } from 'lucide-react'
export const Box = ({ children }) => (
  <Paper component="section" variant="outlined">
    {children}
  </Paper>
)
export const Row = ({ children }) => <div className="row">{children}</div>
export const Title = ({ children }) => (
  <Typography component="h2" variant="h6">
    {children}
  </Typography>
)
export const Label = ({ children }) => (children ? <p>{children}</p> : null)
export const Spinner = () => <LinearProgress aria-label="Loading" />
export const Button = ({ title, onPress, danger, disabled }) => (
  <MaterialButton
    disabled={disabled}
    color={danger ? 'error' : 'primary'}
    variant={danger || title === 'Cancel' ? 'outlined' : 'contained'}
    onClick={onPress}
  >
    {title}
  </MaterialButton>
)
export const Field = ({ label, value, onChange, secret, numeric }) => (
  <TextField
    fullWidth
    label={label}
    type={secret ? 'password' : numeric ? 'number' : 'text'}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
)
export const Choice = ({ label, value, onChange, options }) => (
  <TextField
    select
    fullWidth
    label={label}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}
  >
    {!options.some((o) => o.id === '') && <MenuItem value="">Choose…</MenuItem>}
    {options.map((o) => (
      <MenuItem key={o.id} value={o.id}>
        {o.name}
      </MenuItem>
    ))}
  </TextField>
)
export function Photo({ uri, large, alt = 'Product' }) {
  const [failed, setFailed] = useState(null)
  return uri && failed !== uri ? (
    <img
      onError={() => setFailed(uri)}
      alt={alt}
      width={large ? 300 : 88}
      src={uri}
    />
  ) : (
    <i>
      <Package />
    </i>
  )
}
export const List = ({ header, rows, render }) => (
  <>
    {header}
    {rows.length ? (
      <table>
        <tbody>
          {rows.map((item) => (
            <tr key={item.id}>
              <td>{render(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p>No records found</p>
    )}
  </>
)
