"use client"

import { createContext, FC, ReactNode, useContext, useEffect, useReducer } from 'react';

import type { AuthContextType, AuthContextAction } from "@/types/authContextTypes";
import { LocalStorageKeys } from "@/constants/localStorageKeys";
import { AuthContextActionTypes } from "@/constants/actionTypes/authContextActionTypes";
import { User } from "@/types/entities/user";

const initialState: AuthContextType = {
    user: null,
    isAuthenticated: false,
    isInitialized: false,
};

const handlers = {
    INITIALIZE: (state: AuthContextType, action: AuthContextAction) => {
        const { isAuthenticated, user } = action.payload;
        return {
            ...state,
            isAuthenticated,
            isInitialized: true,
            user,
        };
    },
    LOGIN: (state: AuthContextType, action: AuthContextAction) => {
        const { user } = action.payload;
        return {
            ...state,
            isAuthenticated: true,
            user,
        };
    }
};

const reducer = (state: AuthContextType, action: AuthContextAction) => (handlers[action.type] ? (handlers[action.type](state, action) as AuthContextType) : state);

const AuthContext = createContext({
    ...initialState,
    // eslint-disable-next-line
    login: (user: User): Promise<void> => Promise.resolve(),
});

const AuthProvider: FC<{children: ReactNode}> = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        const initialize = async () => {
                const stringUser = localStorage.getItem(LocalStorageKeys.USER);

                if (stringUser) {
                    dispatch({
                        type: AuthContextActionTypes.INITIALIZE,
                        payload: {
                            user: JSON.parse(stringUser),
                            isAuthenticated: true
                        }
                    })
                } else {
                    dispatch({
                        type: AuthContextActionTypes.INITIALIZE,
                        payload: {
                            isAuthenticated: false
                        }
                    })
                }
        };

        initialize();
    }, []);

    const login = async (user: User) => {
        localStorage.setItem(LocalStorageKeys.USER, JSON.stringify(user))
        dispatch({
            payload: {
                user
            },
            type: AuthContextActionTypes.LOGIN
        });
    };

    return (
        <AuthContext.Provider
            value={{
                ...state,
                login,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
export { AuthContextType };
export default AuthProvider;