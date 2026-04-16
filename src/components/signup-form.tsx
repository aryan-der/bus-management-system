import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { authRoute } from "@/const/route";
import busManage from "../assets/bus-manage.jpg";
import { useState } from "react";
import useAuth from "@/hooks/useAuth";
import type { AuthSignupPayloadType } from "@/types/payload/authPayloadType";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "User"
  });

  const {signUp} = useAuth()

  const { mutateAsync } = signUp()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload: AuthSignupPayloadType = {
      email: formData.email,
      username: formData.username,
      password: formData.password,
    }

    mutateAsync(payload)
    // localStorage.setItem("user", JSON.stringify(formData));

    // toast.success(
    //   "Account Created Successfully.",
    // );

    // navigate(adminRoute.dashboard.base)
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 max-w-md mx-auto w-full"
          >
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Create your account</h1>
              </div>
              <Field>
                <FieldLabel htmlFor="email">
                  Email <span className="text-red-600">*</span>
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="username">
                  User Name <span className="text-red-600">*</span>
                </FieldLabel>
                <Input
                  id="username"
                  type="text"
                  placeholder="Vickey_"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">
                      Password <span className="text-red-600">*</span>
                    </FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirmPassword">
                      Confirm Password <span className="text-red-600">*</span>
                    </FieldLabel>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </Field>
                </Field>
                {formData.password !== formData.confirmPassword
                  ? (
                    <FieldDescription className="text-red-600">
                      Passwords do not match.
                    </FieldDescription>
                  )
                  : (
                    <FieldDescription>
                      Must be at least 8 characters long.
                    </FieldDescription>
                  )}
              </Field>
              <Field>
                <Button type="submit">Create Account</Button>
              </Field>

              <FieldDescription className="text-center">
                Already have an account?{" "}
                <Link to={authRoute.login} className="hover:underline">
                  Sign in
                </Link>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:flex items-center justify-center">
            <img
              src={busManage}
              alt="Image"
              className="max-h-full max-w-full object-cover p-0 opacity-60"
            />
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>
        {" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
