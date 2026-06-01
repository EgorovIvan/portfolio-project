// import axios from "axios";
// import { useSelector } from "react-redux";
// import { selectAuth } from "../store/auth/AuthStore";

// const useApi = () => {
//     const { token } = useSelector(selectAuth);
//
//     const apiClient = axios.create({
//         baseURL: "https://api.example.com",
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     });
//
//     return apiClient;
// };

// export default useApi;

// import { useEffect, useState } from "react";
// import { fetchAccountBalance, AccountBalanceResponse } from "../services/apiService";
//
// export const useApi = () => {
//     const [assets, setAssets] = useState<AccountBalanceResponse>();
//     const [loading, setLoading] = useState(true);
//
//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const [data] = await Promise.all([fetchAccountBalance()]);
//                 setAssets(data);
//             } catch (error) {
//                 console.error("Error fetching data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//
//         void fetchData();
//     }, []);
//
//     return { assets, loading };
// };
