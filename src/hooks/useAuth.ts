import { authEndpoint } from "@/const/endpoint"
import { useUserContext } from "@/context/user/userContext"
import { funcFetch } from "@/func/funcFetch"
import type { ResTypes } from "@/func/funcRefreshToken"
import type { UserDataType } from "@/types/data/userDataType"
import type { AuthLoginPayloadType, AuthSignupPayloadType } from "@/types/payload/authPayloadType"
import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import useLocalStorage from "./useLocalstorage"
import { userLoginData } from "@/const/localstorageKey"
import { adminRoute, authRoute, userRoute } from "@/const/route"
import { toast } from "sonner"

export default function useAuth() {

    const { setUser } = useUserContext()
    const navigate = useNavigate()
    const { setValue } = useLocalStorage(userLoginData)

    // ✅ useMutation directly hook level par call karo
    const loginMutation = useMutation({
        mutationFn: (body: AuthLoginPayloadType) =>
            funcFetch({
                endPoint: authEndpoint.login,
                method: "POST",
                body,
            }) as Promise<ResTypes<UserDataType>>,

        onSuccess: (data) => {
            if (data) {
                setUser(data?.data)
                setValue(data?.data)
                if (data?.data?.role === "Admin") {
                    navigate(adminRoute.dashboard.base)
                } else {
                    navigate(userRoute.dashboard.base)
                }
            }
        }
    })

    // ✅ useMutation directly hook level par call karo
    const signUpMutation = useMutation({
        mutationFn: (body: AuthSignupPayloadType) =>
            funcFetch({
                endPoint: authEndpoint.signup,
                method: "POST",
                body,
            }) as Promise<ResTypes<number>>,

        onSuccess: () => {
            toast.success("Registration successful! Please login to continue.")
            navigate(authRoute.login) // ✅ authEndpoint ni jagya authRoute
        },
    })

    return {
        loginMutation,
        signUpMutation
    }
}