import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@radix-ui/themes/styles.css";
import {Theme} from "@radix-ui/themes";
import Login from "./Login.jsx";
import './main.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Theme accentColor="ruby" grayColor="mauve" panelBackground="translucent" appearance="dark">
            <Login />
        </Theme>
    </StrictMode>,
)
