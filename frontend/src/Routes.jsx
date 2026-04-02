import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Verification } from "./view/admin/auth/verification/Verification";
import { Login } from "./view/admin/auth/login/Login";
import { ForgetPassword } from "./view/admin/auth/login/ForgetPassword";
import AdminAuth from "./view/admin/auth/verification/AdminAuth";
import { SuperAdminLogin } from "./view/admin/auth/login/SuperAdminLogin";
 

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Verification />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/superadmin-login",
      element: <SuperAdminLogin />,
    },
    {
      path: "/forgetpassword",
      element: <ForgetPassword />,
    },
    // {
    //   path: "/field-worker-account-delete-request",
    //   element: <FieldWorkerAccountDeleteRequest />,
    // },
    // {
    //   path: "/privacy-policy",
    //   element: <PrivacyPolicy />,
    // },
    {
      path: "/admin/:page",
      element: <AdminAuth />,
    },
  ],
  {
    future: {
      v7_startTransition: true, // Enable React.startTransition behavior
    },
  }
);

export const Routing = () => {
  return <RouterProvider router={router} />;
};



// import { Routes, Route, BrowserRouter } from "react-router-dom";
// import { Verification } from "./view/admin/auth/verification/Verification";
// import { Login } from "./view/admin/auth/login/Login";
// import { ForgetPassword } from "./view/admin/auth/login/ForgetPassword";
// import AdminAuth from "./view/admin/auth/verification/AdminAuth";

// export const Routing = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Verification />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/forgetpassword" element={<ForgetPassword />} />
//         <Route path="/admin/:page" element={<AdminAuth />} />
//       </Routes>
//     </BrowserRouter>
//   );
// };
