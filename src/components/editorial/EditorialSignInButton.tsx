"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";

export function EditorialSignInButton({
    children,
    className,
    redirectTo = "/dashboard",
}: {
    children: React.ReactNode;
    className?: string;
    redirectTo?: string;
}) {
    const [loading, setLoading] = useState(false);
    const { status } = useSession();

    if (status === "authenticated") {
        return (
            <Link href={redirectTo} className={className} prefetch={false}>
                Open desk
            </Link>
        );
    }

    return (
        <button
            type="button"
            className={className}
            disabled={loading}
            onClick={async () => {
                setLoading(true);
                try {
                    await signIn("google", { redirectTo });
                } catch {
                    setLoading(false);
                }
            }}
        >
            {loading ? (
                <span
                    className="flex-none rounded-full border-2 border-current border-r-transparent [animation:spin_700ms_linear_infinite] size-4"
                    aria-hidden="true"
                />
            ) : (
                children
            )}
        </button>
    );
}
