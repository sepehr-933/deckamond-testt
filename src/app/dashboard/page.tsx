"use client"

import { useAuth } from "@/contexts/userAuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
    const { isAuthenticated, isInitialized } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isInitialized && !isAuthenticated) {
            router.push("/auth");
        }
    }, [isAuthenticated, isInitialized, router]);

    if (!isAuthenticated) {
        return null
    }

    return <h1>Welcome to the Dashboard, !</h1>;
}
