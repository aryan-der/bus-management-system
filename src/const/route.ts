import { funcGetChildPath } from "@/func/funcGetChildPath"

const authBaseRoute = '/auth'

export const authRoute = {
    base: authBaseRoute,
    signUp: `${authBaseRoute}/signup`,
    login: `${authBaseRoute}/login`,
    forgotPassword: `${authBaseRoute}/forgot-password`
}

export const authChildRoute = {
    signup: funcGetChildPath(authRoute.signUp, authRoute.base),
    login: funcGetChildPath(authRoute.login, authRoute.base),
    forgotPassword: funcGetChildPath(authRoute.forgotPassword, authRoute.base)
}

const adminBaseRoute = '/admin'

export const adminRoute = {
    base: adminBaseRoute,
    dashboard: {
        base: `${adminBaseRoute}/dashboard`,
    },
    employee: {
        base: `${adminBaseRoute}/employee`,
    },
}

export const adminChildRoute = {
    dashboard: funcGetChildPath(adminRoute.dashboard.base, adminRoute.base),
    employee: funcGetChildPath(adminRoute.employee.base, adminRoute.base)
}