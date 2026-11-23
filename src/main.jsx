import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "@radix-ui/themes/styles.css";
import App from './App.jsx'
import {Theme} from "@radix-ui/themes";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Theme accentColor="ruby" grayColor="mauve" panelBackground="translucent" appearance="dark">
        <App />
      </Theme>
  </StrictMode>,
)
