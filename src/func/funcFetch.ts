import { baseApiUrl } from "@/const/env"
import { funcRefresh } from "./funcRefreshToken"
import { funcGetUser, funcSetUser } from "./funcGetUser"

type FetchPropsType = {
  endPoint: string
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: unknown
  headers?: Record<string, string>
}

export async function funcFetch<T = unknown>({
  endPoint,
  method = "GET",
  body,
  headers,
}: FetchPropsType): Promise<T> {
  const user = funcGetUser()

  const fetchOptions: RequestInit = {
    method,
    headers: {
      ...(body && !(body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...(user ? { Authorization: `Bearer ${user?.jwtToken}` } : {}),
      ...(headers || {}),
    },
    ...(body
      ? {
          body: body instanceof FormData ? body : JSON.stringify(body),
        }
      : {}),
  }

  try {
    const res = await fetch(`${baseApiUrl}${endPoint}`, fetchOptions)

    const contentType = res.headers.get("content-type")

    let data: unknown

    if (contentType?.includes("application/json")) {
      data = await res.json()
    } else if (contentType?.includes("application/pdf")) {
      data = await res.arrayBuffer()
    } else {
      data = await res.text()
    }

    if (!res.ok) {
      if (res.status === 401) {
        if (!user || !user.refreshToken || !user.userName || !user.jwtToken) {
          throw new Error("Unauthorized. Please login again.")
        }

        const refreshed = await funcRefresh({
          baseApiUrl,
          refreshToken: user.refreshToken,
          userName: user.userName,
          jwtToken: user.jwtToken,
        })

        funcSetUser({
          user: {
            ...user,
            jwtToken: refreshed?.data ?? "",
          },
        })

        return funcFetch({
          endPoint,
          body,
          headers,
          method,
        })
      }

      const message =
        typeof data === "string"
          ? data
          : typeof (data as { message?: unknown } | null)?.message === "string"
            ? (data as { message: string }).message
            : "Something went wrong"

      throw new Error(message)
    }

    return data as T
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error("Something went wrong")
  }
}
