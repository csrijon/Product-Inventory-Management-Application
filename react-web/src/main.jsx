import palette from '../../shared/colors.json'
import GlobalStyles from '@mui/material/GlobalStyles'
import '@fontsource-variable/inter'
import { ThemeProvider } from '@mui/material/styles'
import theme from './theme'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles
        styles={{
          ':root': Object.fromEntries(
            Object.entries(palette).map(([name, color]) => ['--' + name, color])
          ),
        }}
      />
      <App />
    </ThemeProvider>
  </StrictMode>
)
