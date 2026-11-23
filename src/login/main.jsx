import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@radix-ui/themes/styles.css";
import {Theme} from "@radix-ui/themes";
import Login from "./Login.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Theme>
            <Login />
        </Theme>
    </StrictMode>,
)
