import Container from "typedi";
import {
  BrowserRouter,
  HashRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { observer } from "mobx-react";
import { changeTheme, muiDarkTheme, muiLightTheme } from "../styles/theme";
import { ThemeProvider, Typography } from "@mui/material";
import { GlobalOptionService } from "../modules/Config/GlobalOptionService";
import AuthService from "../modules/Auth/AuthServices";
import AlertComponent from "../components/Alert";
import Layout from "../components/Layout";
import HomePage from "./Home";
import ProductDetailPage from "../modules/Product/ProductDetail";
import LoginPage from "../modules/Auth/LoginPage";
import RegisterPage from "../modules/Auth/RegisterPage";
import AdminDashboard from "../modules/Admin/AdminDashboard";
import CartPage from "../modules/Product/CartPage";
import CheckoutPage from "../modules/Product/CheckoutPage";
import ProfilePage from "../modules/Auth/ProfilePage";

const pages = [
  {
    path: "/",
    element: <Layout><HomePage /></Layout>,
  },
  {
    path: "/admin",
    element: <Layout><AdminDashboard /></Layout>,
  },
  {
    path: "/cart",
    element: <Layout><CartPage /></Layout>,
  },
  {
    path: "/checkout",
    element: <Layout><CheckoutPage /></Layout>,
  },
  {
    path: "/login",
    element: <Layout><LoginPage /></Layout>,
  },
  {
    path: "/register",
    element: <Layout><RegisterPage /></Layout>,
  },
  {
    path: "/profile",
    element: <Layout><ProfilePage /></Layout>,
  },
  {
    path: "/product-detail",
    element: <Layout><ProductDetailPage /></Layout>,
  },
];

export interface MenuItem {
  name: string;
  icon?: string;
  children?: MenuItem[];
  path: string;
  element?: React.ReactNode;
  role?: string[];
  devision?: string[];
  onClick?: () => void;
}

export const menuItems: MenuItem[] = [
  {
    name: "Dashboard",
    icon: "pi pi-home",
    path: "/dashboard",
  },
];

const convertMenuItemsToPages = (menuItems: MenuItem[]) => {
  const pages: { path: string; element: React.ReactNode }[] = [];

  menuItems.forEach((item) => {
    if (item.path) {
      pages.push({ path: item.path, element: item.element });
    }
    if (item.children) {
      pages.push(...convertMenuItemsToPages(item.children));
    }
  });

  return pages;
}

export const Router = observer(() => {
  const globalOptions = Container.get(GlobalOptionService);
  const auth = Container.get(AuthService);

  useEffect(() => {
    changeTheme(globalOptions.appTheme);
  }, [globalOptions.appTheme]);

  return (
    <ThemeProvider
      theme={
        globalOptions.appTheme.includes("Dark") ? muiDarkTheme : muiLightTheme
      }
    >
      <AlertComponent />
      <BrowserRouter>
        <Routes>
          {[...pages, ...convertMenuItemsToPages(menuItems)].map((page) => (
            <Route
              path={page.path}
              key={page.path}
              element={
                <>
                  {/* {!auth.data && page.path !== "/login" && (
                    <Navigate to="/login" replace />
                  )} */}
                  {page.element ? page.element : <Layout>
                    <Typography fontSize={24} variant="h1" color="error">
                      {page.path} Sedang Dalam Pengembangan
                    </Typography>
                  </Layout>}
                </>
              }
            />
          ))}
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
});
