import {AuthContextAction} from "@/types/authContextTypes";

const AuthContextActionTypes = {
    LOGIN: 'LOGIN',
    INITIALIZE: 'INITIALIZE',
} as const;

export {
    AuthContextActionTypes,
}