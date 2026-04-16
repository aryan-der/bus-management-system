import { authEndpoint } from "@/const/endpoint"

export type ResTypes<T> = {
    data: T
    httpStatus: number
    message: string
    status: boolean
  }  

export async function funcRefresh({
  baseApiUrl,
  refreshToken,
  userName,
  jwtToken,
}: {
  baseApiUrl: string
  refreshToken: string
  userName: string
  jwtToken: string
}): Promise<ResTypes<string>> {
  try {
    const res = await fetch(`${baseApiUrl}${authEndpoint?.refreshToken}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(jwtToken ? { Authorization: `Bearer ${jwtToken}` } : {}),
      },
      body: JSON.stringify({
        refreshToken,
        userName,
      }),
    })

    const contentType = res.headers.get("content-type")

    const data: unknown =
      contentType && contentType.includes("application/json")
        ? await res.json()
        : await res.text()

    if (!res.ok) {
      const message =
        typeof data === "string"
          ? data
          : typeof (data as { message?: unknown } | null)?.message === "string"
            ? (data as { message: string }).message
            : "We couldn't refresh your session. Please try logging in again."

      throw new Error(message)
    }

    const isResTypesString = (value: unknown): value is ResTypes<string> => {
      if (!value || typeof value !== "object") return false

      const v = value as {
        data?: unknown
        httpStatus?: unknown
        message?: unknown
        status?: unknown
      }

      return (
        typeof v.data === "string" &&
        typeof v.httpStatus === "number" &&
        typeof v.message === "string" &&
        typeof v.status === "boolean"
      )
    }

    const isAccessTokenResponse = (
      value: unknown
    ): value is { accessToken: string } => {
      if (!value || typeof value !== "object") return false

      const v = value as { accessToken?: unknown }
      return typeof v.accessToken === "string"
    }

    // Backend may return either `{ data, httpStatus, message, status }`
    // or just `{ accessToken }` during refresh.
    if (isResTypesString(data)) return data

    if (isAccessTokenResponse(data)) {
      return {
        data: data.accessToken,
        httpStatus: res.status,
        message: "",
        status: res.ok,
      }
    }

    throw new Error("Unexpected refresh response")
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message)
    }

    throw new Error("We couldn't refresh your session. Please try logging in again.")
  }
}
