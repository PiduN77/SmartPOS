"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

type User = {
  id: number;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

export default function Home() {
  const [message, setMessage] = useState("loading...");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error(err));

    fetch("http://localhost:3001/users/1")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-screen">
      <div className="flex flex-col mb-5">
        <h1 className="font-bold text-4xl text-center">{message}</h1>
        <div className="space-y-1 text-center pt-2">
          <p className="text-2xl">
            Your name is{" "}
            <span className="font-bold">{user?.name ?? "unknown"}</span>
          </p>
          <p className="text-lg truncate">
            Your email is {user?.email ?? "unknown"}
          </p>
        </div>
      </div>
      <Button>Hello</Button>
    </div>
  );
}
