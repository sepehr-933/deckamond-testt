import { useQuery } from "@tanstack/react-query";
import {getUser} from "@/api/auth";

export const useRandomUser = (enabled: boolean) =>
    useQuery({
        queryKey: ["randomUser"],
        queryFn: getUser,
        enabled,
    });
