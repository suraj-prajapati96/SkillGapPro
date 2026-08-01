// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import { ClerkProvider } from '@clerk/clerk-react'
// import { BrowserRouter } from 'react-router-dom'
// import App from './App'
// import './index.css'

// const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// if (!CLERK_KEY) {
//   throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in .env')
// }

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <ClerkProvider publishableKey={CLERK_KEY} afterSignOutUrl="/">
//       <BrowserRouter>
//         <App />
//       </BrowserRouter>
//     </ClerkProvider>
//   </React.StrictMode>
// )

//as per chatgpt suggestions, we will keep main.jsx minimal and move all logic to main.jsx. This is the new main.jsx:

import React from "react";
import "./index.css";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

ReactDOM.createRoot(document.getElementById("root")).render(
  <ClerkProvider publishableKey={clerkPubKey}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ClerkProvider>,
);
