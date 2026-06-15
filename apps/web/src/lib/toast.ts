import toast from "react-hot-toast";

export const success = (msg: string) => toast.success(msg, { duration: 4000 });
export const error   = (msg: string) => toast.error(msg,   { duration: Infinity });
export const info    = (msg: string) => toast(msg,          { duration: 4000 });
