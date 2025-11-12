import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  const handleLogout = async () => {
    "use server";
    await signOut();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white">
      <div className="mx-6 flex w-full max-w-2xl flex-col gap-8 rounded-3xl border border-white/10 bg-black/40 px-12 py-16 text-center shadow-2xl backdrop-blur">
        <h1 className="text-5xl font-semibold">Homepage</h1>
        <p className="text-lg text-slate-200">
          Welcome{" "}
          <span className="font-medium text-white">
            {session.user?.name ?? "there"}
          </span>
          ! We&apos;ll turn this into a Trello-style workspace next.
        </p>
        <form action={handleLogout} className="flex justify-center">
          <button
            type="submit"
            className="rounded-full bg-slate-700 px-6 py-2 text-base font-medium text-white transition hover:bg-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}


