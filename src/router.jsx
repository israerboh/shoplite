import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import AdminRoute from "./features/auth/AdminRoute";

import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import FavoritesPage from "./pages/FavoritesPage";
import OrdersPage from "./pages/OrdersPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <CatalogPage /> },
      { path: "produits", element: <CatalogPage /> },
      { path: "produits/:id", element: <ProductPage /> },
      { path: "panier", element: <CartPage /> },
      { path: "favoris", element: <FavoritesPage /> },
      { path: "connexion", element: <LoginPage /> },
      { path: "inscription", element: <RegisterPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "commande", element: <CheckoutPage /> },
          { path: "commande/confirmation/:numero", element: <OrderConfirmationPage /> },
          { path: "compte/commandes", element: <OrdersPage /> },
        ],
      },
      {
        path: "admin",
        element: <AdminRoute />,
        children: [
          { index: true, element: <AdminDashboardPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);