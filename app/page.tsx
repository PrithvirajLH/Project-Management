import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const session = await auth();

  if (session) {
    redirect("/home");
  }

  const handleLogin = async () => {
    "use server";
    await signIn("azure-ad");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="mx-6 flex w-full max-w-xl flex-col items-center rounded-3xl border border-white/10 bg-black/40 p-12 text-center shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-semibold tracking-tight">
          Build Your Next Trello Clone
        </h1>
        <p className="mt-4 text-lg text-slate-200">
          Sign in with your Azure account to start organizing boards, lists, and
          cards. We&apos;ll take it one step at a time.
        </p>
        <form action={handleLogin} className="mt-10 w-full">
          <button
            type="submit"
            className="w-full rounded-full bg-sky-500 px-6 py-3 text-lg font-medium text-white shadow-lg transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            Sign in with Azure
          </button>
        </form>
      </div>
    </div>
  );
}

