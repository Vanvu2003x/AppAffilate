import AuthPanel from "@/components/auth/AuthPanel";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#fff8f2] dark:bg-slate-950">
      <div className="container mx-auto px-4 py-8 md:px-8 md:py-10">
        <AuthPanel />
      </div>
    </div>
  );
}
