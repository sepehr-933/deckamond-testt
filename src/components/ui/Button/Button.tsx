import React from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, loading, ...props }) => {
    return (
        <button className={styles.button} disabled={loading} {...props}>
            {loading ? "Loading..." : children}
        </button>
    );
};
