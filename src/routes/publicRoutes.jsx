import { lazy, Suspense } from "react";

const Mockman = lazy(() => import("mockman-js"));

import { Login, ProductDetails, ProductListing, Signup } from "../pages";

const authRoutes = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
];

const contentRoutes = [
  {
    path: "/products",
    element: <ProductListing />,
  },

  {
    path: "/product/:productId",
    element: <ProductDetails />,
  },

  {
    path: "/mockman",
    element: (
      <Suspense fallback={<p role="status">Loading API playground…</p>}>
        <Mockman />
      </Suspense>
    ),
  },
];
export { authRoutes, contentRoutes };
