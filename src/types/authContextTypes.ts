import {User} from "@/types/entities/user";

type ActionTypeUnion = "INITIALIZE" | "LOGIN";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isInitialized: boolean;
}

interface AuthContextAction {
    payload: Partial<AuthContextType>
    type: ActionTypeUnion
}

export {
    type AuthContextType,
    type AuthContextAction,
    type ActionTypeUnion
};