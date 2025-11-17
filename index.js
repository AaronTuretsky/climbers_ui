import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '.src/App'; // Imports the main application component

// Finds the root element in the index.html file (usually <div id="root"></div>)
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

// Renders the main App component inside the root element
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);