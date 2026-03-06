import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Register from "./components//Register/Register";
import Login from "./components//Login/Login";
import Notfound from "./components/Notfound/Notfound";
import { HeroUIProvider } from "@heroui/react";
import AuthContextProvider from "./components/Context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Profile from "./components/Profile/Profile";
import { QueryClient } from "@tanstack/react-query";
import PostDetails from "./components/PostDetails/PostDetails";
import { QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";
import { Offline } from "react-detect-offline";
import ChangePasswordPage from "./components/ChangePassword/ChangePassword";


const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <ProtectedRoute><Home/></ProtectedRoute> },
      { path: "home", element: <ProtectedRoute><Home/></ProtectedRoute> },
      { path: "register", element: <Register /> },
      { path: "changePassword", element: <ChangePasswordPage /> },
      { path: "login", element: <Login /> },
      { path: "profile", element: <ProtectedRoute><Profile/></ProtectedRoute> },
      { path: "postDetails/:id", element: <ProtectedRoute><PostDetails/></ProtectedRoute> },
      { path: "*", element: <Notfound /> },
    ],
  },
]);

const queryClientConfig = new QueryClient()

export default function App() {
  return (
    <>
    <QueryClientProvider client={queryClientConfig}>
        <AuthContextProvider>
          
        <HeroUIProvider>
          <RouterProvider router={router} />
          <ToastContainer/>
        </HeroUIProvider>
      
      </AuthContextProvider>
    </QueryClientProvider>


    <Offline>
      <div className="bg-black text-white fixed bottom-10 left-10">
        <p>You are currently offline</p>
      </div>
    </Offline>



    </>
  );
}
