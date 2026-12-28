import { get } from "../../utils/web"

export const getAccountList = () => get("/accounts");
export const getRoleList = () => get("/roles");