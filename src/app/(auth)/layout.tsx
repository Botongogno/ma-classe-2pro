
import { AuthProvider } from '@/context/AuthContext';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
        <div className="flex min-h-screen items-center justify-center bg-muted/50">
            {children}
        </div>
    </AuthProvider>
  );
}
