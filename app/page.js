import { Button } from "@/components/ui/button";
import { UserButton } from "@stackframe/stack";
import Image from "next/image";

export default function Home() {
  return (
      <div>
          <h1>Welcome to Mock Interview AI</h1>
          <p>Your personal AI-powered mock interview assistant.</p>
          <Button>Get Started</Button>
          <UserButton />
      </div>
  );
}
