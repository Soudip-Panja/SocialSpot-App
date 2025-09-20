import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import App from './App.jsx'
import AboutUs from './pages/AboutUs.jsx';
import ContactUs from './pages/ContactUs.jsx';
import EventDetails from './pages/EventDetails'; 

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/aboutUs",
    element: <AboutUs />
  },
  {
    path: "/contactUs",
    element: <ContactUs />
  },
  {
    path: "/event/:eventId",
    element: <EventDetails />
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={ router } />
  </StrictMode>,
)
