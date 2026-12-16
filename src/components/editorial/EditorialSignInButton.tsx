"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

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
            {loading ? <span className="spinner" aria-hidden="true" /> : children}
        </button>
    );
}
