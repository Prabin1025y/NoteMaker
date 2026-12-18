"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Logo } from "@/components/editorial/Logo";

type Props = {
    roles?: string[] | string;
    redirectTo?: string;
    children: React.ReactNode;
};
export default function AuthGate({
    roles,
    redirectTo = "/",
    children,
}: Props) {
    const router = useRouter();
    // const { user, loading, hasRole } = useAuth();
    const { status, data } = useSession();

    useEffect(() => {
        if (status === "loading") return;

        if (!data?.user) {
            router.replace(redirectTo);
            return;
        }

        if (
            roles &&
            !(Array.isArray(roles) ? roles : [roles]).includes(data.user.role)
        ) {
            router.replace("/403");
        }
    }, [status, data, roles, redirectTo, router]);

    if (status === "loading") {
        return (
            <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[var(--bg,#f2ecdf)] px-6 text-[var(--ink,#23211d)]">
                <Logo href="/" />
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted,#6b6358)]">
                    <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
                    Opening your desk
                </div>
            </div>
        );
    }

    if (
        !data?.user ||
        (roles &&
            !(Array.isArray(roles) ? roles : [roles]).includes(data.user.role))
    )
        return null;

    return <>{children}</>;
}
