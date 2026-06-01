import React from "react";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import "./fonts/Poppins.css";
import "./styles/main.scss";

const App: React.FC = () => {
    // useTokenRefresh();
    return <RouterProvider router={router} />;
};

export default App;
