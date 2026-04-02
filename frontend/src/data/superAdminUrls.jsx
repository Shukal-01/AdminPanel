export const baseUrl = import.meta.env.VITE_APP_BACKEND_1;

const superAdminUrl = {
    login: `${baseUrl}/superadmin/superadmin-login`,
    adminVerifyToken: `${baseUrl}/auth/verify-token`,
}

export default superAdminUrl;