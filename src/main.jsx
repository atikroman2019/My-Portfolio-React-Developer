import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Homepage from './Homepage';
import BlogDetails from './BlogDetails'; // <-- Add this import
import ErrorPage from './ErrorPage';

// ROUTES
const router = createBrowserRouter([
  {
    path: "/",
    element: <Homepage />,
    errorElement: <ErrorPage></ErrorPage>
  },
  {
    path: "/blog/:id",
    element: <BlogDetails />, // <-- Blog Details Page Route
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
