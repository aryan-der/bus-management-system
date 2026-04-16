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
import { adminRoute, userRoute } from "@/const/route"
import { toast } from "sonner"

export default function useAuth() {
  const { setUser } = useUserContext()
  const navigate = useNavigate()
  const { setValue } = useLocalStorage(userLoginData)

  const isUserDataType = (value: unknown): value is UserDataType => {
    if (!value || typeof value !== "object") return false
    const v = value as Partial<UserDataType>
    return (
      typeof v.jwtToken === "string" &&
      typeof v.refreshToken === "string" &&
      (v.role === "Admin" || v.role === "User") &&
      typeof v.userId === "string" &&
      typeof v.userName === "string"
    )
  }

  const isBackendLoginResponse = (
    value: unknown
  ): value is {
    accessToken: string
    refreshToken: string
    user: { _id: string; username: string; role: "Admin" | "User" }
  } => {
    if (!value || typeof value !== "object") return false
    const v = value as {
      accessToken?: unknown
      refreshToken?: unknown
      user?: unknown
    }

    const u = v.user as
      | { _id: unknown; username?: unknown; role?: unknown }
      | undefined

    return (
      typeof v.accessToken === "string" &&
      typeof v.refreshToken === "string" &&
      !!u &&
      typeof u.username === "string" &&
      (u.role === "Admin" || u.role === "User") &&
      typeof u._id === "string"
    )
  }

  const loginMutation = useMutation({
    mutationFn: (body: AuthLoginPayloadType) =>
      funcFetch<unknown>({
        endPoint: authEndpoint.login,
        method: "POST",
        body,
      }),
    onSuccess: (data) => {
      // 1) If API already returned `{ data: UserDataType }`, support it.
      const maybeResTypes = data as Partial<ResTypes<UserDataType>> | null
      const userFromResTypes = maybeResTypes?.data && isUserDataType(maybeResTypes.data)

      // 2) Otherwise, map backend login response `{ accessToken, refreshToken, user }`.
      const userFromBackend =
        isBackendLoginResponse(data) && data.user
          ? {
              jwtToken: data.accessToken,
              refreshToken: data.refreshToken,
              role: data.user.role,
              userId: data.user._id,
              userName: data.user.username,
            }
          : null

      const user = userFromResTypes ? maybeResTypes.data : userFromBackend
      if (!user) return

      setUser(user)
      setValue(user)

      navigate(user.role === "Admin" ? adminRoute.dashboard.base : userRoute.dashboard.base)
    },
  })

  const signUpMutation = useMutation({
    mutationFn: (body: AuthSignupPayloadType) =>
      funcFetch<ResTypes<number>>({
        endPoint: authEndpoint.signup,
        method: "POST",
        body,
      }),
    onSuccess: () => {
      toast.success("Registration successful! Please login to continue.")
      navigate(authEndpoint.login)
    },
  })

  // Keep the existing API shape used by `src/components/signup-form.tsx`
  return {
    login: () => loginMutation,
    signUp: () => signUpMutation,
  }
}