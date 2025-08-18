"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

import { authClient } from "@/lib/auth-client";

export default function Home() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const onRegister = async () => {
    authClient.signUp.email({
      email,
      name,
      password,
    }, {
      onSuccess: () => {
        console.log("success");
      },

      onError: (error) => {
        console.log("Something went wrong!", error);
      },
    })
  };

  const onLogin = async () => {
    authClient.signIn.email({
      email,
      password,
    }, {
      onSuccess: () => {
        console.log("success");
      },

      onError: (error) => {
        console.log("Something went wrong!", error);
      },
    })
  };

  const { data: session } = authClient.useSession();

  if (session) {
    return (
      <div className="min-h-[60vh] w-full p-4 flex items-center justify-center">
        <Card className="max-w-md rounded-2xl shadow-sm w-full">
          <CardHeader>
            <CardTitle className="text-xl">Sign Out</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base">You are logged in as <strong>{session.user.name}</strong></p>
          </CardContent>
          <CardFooter>
            <Button onClick={() => authClient.signOut()} className="w-full">
              Sign Out
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }
  return (
    <div className="min-h-[60vh] w-full p-4 md:p-8">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
        {/* Sign Up Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Create account</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                />
              </div>
              <CardFooter className="p-0 pt-2">
                <Button type="submit" className="w-full" onClick={onRegister}>
                  Create User
                </Button>
              </CardFooter>
            </div>
          </CardContent>
        </Card>

        {/* Login Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">Log in</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3" >
              <div className="space-y-1">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>
              <CardFooter className="p-0 pt-2">
                <Button type="submit" className="w-full" onClick={onLogin}>
                  Login
                </Button>
              </CardFooter>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
