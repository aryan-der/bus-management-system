import { userLoginData } from "@/const/localstorageKey"
import type { UserDataType } from "@/types/data/userDataType"

export function funcGetUser(): UserDataType | null {
  const data = localStorage.getItem(userLoginData)
  return data ? JSON.parse(data) : null
}

export function funcSetUser({ user }: { user: UserDataType }) {
  localStorage.setItem(userLoginData, JSON.stringify(user))
}
