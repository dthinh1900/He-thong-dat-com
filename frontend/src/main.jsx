import React from 'react';
import ReactDOM from 'react-dom/client';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import App from './App';
import theme from './theme';
import './styles/global.css';
import './styles/header.css';
import './styles/login.css';
import './styles/registration.css';
import './styles/profile.css';
import './styles/toast.css';
import './styles/navigation.css';
import './styles/redesign.css';
import './styles/user-workspace.css';
import './styles/ui-system.css';
import './styles/admin-system.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}><App /></ThemeProvider>
    </StyledEngineProvider>
  </React.StrictMode>,
);
