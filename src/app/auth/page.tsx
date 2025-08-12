"use client";

import React, {useCallback, useEffect, useState} from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { authSchema, AuthFormValues } from "@/lib/validations/authSchema";

import { Input } from "@/components/ui/Input/Input";
import { Button } from "@/components/ui/Button/Button";

import { useAuth } from "@/contexts/userAuthContext";
import {getUser } from "@/api/auth";

export default function AuthPage() {
    const router = useRouter();
    const {login, isAuthenticated} = useAuth();
    const { register, handleSubmit, formState: { errors } } = useForm<AuthFormValues>({
        resolver: zodResolver(authSchema),
    });

    const onSubmit = useCallback(async (data: AuthFormValues) => {
        const userData = await getUser();
        await login(userData.data.results[0]);
        router.push("/dashboard");
    }, []);

    if (isAuthenticated) {
        router.push("/dashboard");
    }

    return (
        <div className="authPage">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    label="Phone Number"
                    placeholder="09xxxxxxxxx"
                    {...register("phone")}
                    error={errors.phone?.message}
                />
                <Button type="submit" loading={false}>Login</Button>
            </form>
        </div>
    );
}
