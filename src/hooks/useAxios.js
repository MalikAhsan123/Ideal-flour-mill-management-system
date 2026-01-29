// Axios hook - returns configured axios instance
import api from "@/services/axios.instance";

export function useAxios() {
  return api;
}

