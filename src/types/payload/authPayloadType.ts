import type { AddUserPayloadTypes } from "./userPayloadType"

export type AuthLoginPayloadType = {
    email: string
    password: string
}

export type AuthLogoutPayloadType = {
  userId: string
}

export type AuthForgotPasswordPayloadType = Pick<AuthLoginPayloadType, "email">

export type AuthSignupPayloadType = Omit<AddUserPayloadTypes, "role">