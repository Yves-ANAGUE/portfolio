// components/ProtectedRoute.js
import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

export default function ProtectedRoute({ children }) {
  const { status } = useSession();
  useEffect(() => {
    if (status === "unauthenticated") signIn();
  }, [status]);
  if (status === "loading") return <div>Chargement...</div>;
  return children;
}
