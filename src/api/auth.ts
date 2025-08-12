/* ***********  USER  *********** */

import axiosInstance from "@/api/axiosConfig";
import {User} from "@/types/entities/user";

export const getUser = async (): Promise<{data:{ results: User[]}}> =>  axiosInstance.get("/", {
    params: {
        results: "1&nat=us"
    }
});