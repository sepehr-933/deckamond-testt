"use client";

import React, {useCallback, useEffect, useState} from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import { authSchema, AuthFormValues } from "@/lib/validations/authSchema";

import { Input } from "@/components/ui/Input/Input";
import { Button } from "@/components/ui/Button/Button";

import { useAuth } from "@/contexts/userAuthContext";
import { getUser } from "@/api/auth";

import authClassName from './auth.module.scss';

export default function AuthPage() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { login, isAuthenticated } = useAuth();

    const { register, handleSubmit, formState: { errors } } = useForm<AuthFormValues>({
        resolver: zodResolver(authSchema),
    });

    const onSubmit = useCallback(async () => {
        setIsLoading(true);
        const userData = await getUser();
        await login(userData.data.results[0]);
        setIsLoading(false);
        router.push("/dashboard");
    }, [login, router]);

    useEffect(() => {
        if (isAuthenticated) {
            router.push("/dashboard");
        }
    }, [isAuthenticated, router]);

    return (
        <div className={authClassName.authPage}>
            {!isAuthenticated && (
              <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    label="Phone Number"
                    placeholder="09xxxxxxxxx"
                    {...register("phone")}
                    error={errors.phone?.message}
                  />
                  <Button type="submit" loading={isLoading}>Login</Button>
              </form>
            )}
        </div>
    );
};
