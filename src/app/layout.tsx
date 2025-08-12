import React from "react";
import type { Metadata } from "next";

import ReactQueryProvider from "@/providers/ReactQueryProvider";
import {AuthProvider} from "@/providers/AuthProvider";

import "./globals.scss";

export const metadata: Metadata = {
    title: "Auth Demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                 <ReactQueryProvider>
                     <AuthProvider>
                        {children}
                    </AuthProvider>
                </ReactQueryProvider>
            </body>
        </html>
    );
}
