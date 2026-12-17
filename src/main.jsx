import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Reshaped } from "reshaped";

import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

import "reshaped/themes/slate/theme.css";
import './index.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Reshaped theme="slate" defaultColorMode="light">
            <App />
        </Reshaped>
    </StrictMode>,
)
