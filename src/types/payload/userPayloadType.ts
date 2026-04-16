export type AddUserPayloadTypes = {
    email: string
    username: string
    password: string
    role: "Admin" | "User"
  }
  
  export type UpdateUserPayloadTypes = AddUserPayloadTypes & {
    id: string | number
  }
  