import { AuthForm } from "@/components/auth-form";
import { Logo } from "@/components/icons";

export default function AuthenticationPage() {
  return (
    <div className="flex flex-col items-center gap-4">
       <Logo className="h-10 w-10 text-primary" />
       <AuthForm />
    </div>
  );
}
