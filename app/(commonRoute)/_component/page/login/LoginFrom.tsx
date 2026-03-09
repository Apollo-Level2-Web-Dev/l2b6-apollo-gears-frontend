"use client";
import { loginAction } from "@/app/(commonRoute)/_action/auth";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useActionState, useEffect } from "react";
import ActionButton from "../ActionButton";
import { useRouter } from "next/navigation";

export default function LoginFrom() {
  const [state, formAction, pending] = useActionState(loginAction, null);
  const route = useRouter();

  useEffect(() => {
    if (!state) return;
    if (!state.success) {
      alert(state.message || "Login failed");
    }
    if (state.success) {
      alert(state.message || "Login successful");
      route.push("/");
    }
  }, [state, route]);

  return (
    <form action={formAction}>
      <Card className="p-5 space-y-4">
        <Input name="email" type="email" placeholder="Email"></Input>
        <Input name="password" type="password" placeholder="password"></Input>
        <ActionButton>Login</ActionButton>
      </Card>
    </form>
  );
}
