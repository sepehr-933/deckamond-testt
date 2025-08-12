"use client"

import {useAuth} from "@/contexts/userAuthContext";
import {redirect} from "next/navigation";

export default async function DashboardPage() {
    const {isAuthenticated} = useAuth();

    if (!isAuthenticated) redirect("/auth");

    return <h1>Welcome to the Dashboard, !</h1>;
}
