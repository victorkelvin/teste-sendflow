import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { StyledEngineProvider, ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { AuthProvider } from './contexts/AuthContext'
import { AppRouter } from './router/AppRouter'
import './index.css'

const rootElement = document.getElementById('root')!

const theme = createTheme({
  components: {
    MuiPopover: { defaultProps: { container: rootElement } },
    MuiPopper: { defaultProps: { container: rootElement } },
    MuiDialog: { defaultProps: { container: rootElement } },
    MuiModal: { defaultProps: { container: rootElement } },
  },
})

createRoot(rootElement).render(
  <StrictMode>
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <AuthProvider>
            <AppRouter />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>
)