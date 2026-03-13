// import axios from "axios";
// import { AuthResponse } from "../types/user";

// let isRefreshing = false;
// const axiosInstance = axios.create({
//     // baseURL: 'http://localhost:8080/',
//     baseURL: '/api',
//     withCredentials: true,
// });

// let failedQueue: any[] = [];

// axiosInstance.interceptors.request.use(
//     async (config: any) => {
//         return config;
//     },
//     (error: any) => {
//         // Gérer l'erreur
//         return Promise.reject(error);
//     },
// );

// const processQueue = (error: any, token: string | null = null) => {
//     failedQueue.forEach((prom) => {
//         if (error) {
//             prom.reject(error);
//         } else {
//             prom.resolve(token);
//         }
//     });
//     failedQueue = [];
// };

// export const setInstanceTokens = (token: string | null) => {
//     if (token) {
//         axiosInstance.defaults.headers.common[
//             "Authorization"
//         ] = `Bearer ${token}`;
//     } else {
//         delete axiosInstance.defaults.headers.common["Authorization"];
//     }
// };

// axiosInstance.interceptors.response.use(
//     (response) => {
//         return response;
//     },
//     async (error) => {
//         const originalRequest = error.config;
//         if (
//             error.response &&
//             error.response.status === 401 &&
//             // eslint-disable-next-line no-underscore-dangle
//             !originalRequest._retry
//         ) {
//             if (isRefreshing) {
//                 return new Promise((resolve, reject) => {
//                     failedQueue.push({ resolve, reject });
//                 })
//                     .then(() => {
//                         return axiosInstance(originalRequest);
//                     })
//                     .catch((err) => {
//                         return Promise.reject(err);
//                     });
//             }


//             isRefreshing = true;
//             // eslint-disable-next-line no-underscore-dangle
//             originalRequest._retry = true;
//             try {
//                 const result = await axios.post<AuthResponse>(
//                     `http://localhost:8000/api/refresh/`,
//                     {},
//                     {
//                         withCredentials: true,
//                     },
//                 );
//                 processQueue(null, result.data.access);
//                 originalRequest.headers.Authorization = 'Bearer '+result.data.access;
//                 setInstanceTokens(result.data.access);
//                 console.log(result.data.access)
//                 return await axiosInstance(originalRequest);
//             } catch (err) {
//                 processQueue(err, null);
//                 return await Promise.reject(err);
//             } finally {
//                 isRefreshing = false;
//             }
//         }
//         return Promise.reject(error);
//     },
// );

//  export default axiosInstance;

   import axios from "axios";
   

    const axiosInstance = axios.create({
       baseURL: 'http://localhost:8000/api/',
      withCredentials: true,
    //   headers : {
    //     Authorization: token ? `Bearer ${token}` : "",
    //     "Content-Type": "application/json"
    //   }
    
     });

    //  axiosInstance.interceptors.request.use(
    //     (config)=> {
    //         const token = localStorage.getItem("token")
    //         if (token) {
    //             config.headers.Authorization = `Bearer ${token}`
    //         }
    //         return config
    //     },
    //     (error) => Promise.reject(error)
    //  )

     export default axiosInstance