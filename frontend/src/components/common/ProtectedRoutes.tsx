import { useAuth } from "@clerk/react";
import { Loader } from "lucide-react";
import { Navigate } from "react-router-dom";

type ProtectedRoutesProps = {
  children: React.ReactNode;
};

export function ProtectedRoutes({children}: ProtectedRoutesProps) {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return (
    <div className="flex h-screen w-screen items-center justify-center">
      <Loader className="animate-spin" />
    </div>);
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }
  return (
    <>
      {children}
    </>
  );
}