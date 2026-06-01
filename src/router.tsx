import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home/Home.tsx";
import NotFound from "./pages/NotFound/NotFound.tsx";
import Dashboard from "./pages/Dashboard/Dashboard.tsx";
import Profile from "./pages/Profile/Profile.tsx";
import Exchanges from "./pages/MyExchanges/MyExchanges.tsx";
import PrivateRoute from "./components/services/PrivateRoute/PrivateRoute.tsx";

const router = createBrowserRouter([
    { path: "*", element: <NotFound /> },

    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/logout",
        element: <Home />,
    },
    /** Приватные маршруты */
    {
        element: <PrivateRoute />,
        children: [
            {
                path: "/dashboard",
                element: <Dashboard />,
            },
            {
                path: "/profile",
                element: <Profile />,
            },
            {
                path: "/exchanges",
                element: <Exchanges />,
            },
        ],
    },
]);

export default router;

export const navigate = router.navigate;
