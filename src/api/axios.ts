import axios, { AxiosError } from "axios";

interface ErrorResponseType {
  errors: string;
  message: string;
}
// export const baseUrl =  "https://bestours-api-psi.vercel.app/"
export const baseUrl = "https://bestours-api-liart.vercel.app/";

const DEFAULT_ERROR_NOTIFICATION = "Something went wrong!";
const AxiosInstance = axios.create({
  // baseURL: "https://bestours-api-psi.vercel.app/",
  baseURL: baseUrl,
});

axios.defaults.headers.common["Accept"] = "application/json";

AxiosInstance.interceptors.request.use(
  async (config) => {
    const token: any = await localStorage.getItem("authToken");
    if (token) {
      // config.headers.Authorization = `${token?.access_token}`;
      config.headers.Authorization = `Bearer ${token}`;

      // config.headers['x-access-token'] = `${token?.access_token}`;
      // config.headers.key = token?.refresh;
      // config.data = Object.assign({}, config.data, {name: 'fahem'});
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

AxiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const errorMessageResponse =
      (error.response?.data as ErrorResponseType)?.message ||
      DEFAULT_ERROR_NOTIFICATION;
    let errorDisc = "";
    const errors = (error.response?.data as ErrorResponseType)?.errors;
    if (errors && typeof errors === "object") {
      const firstKey = Object.keys(errors)[0]; // Get the first key
      errorDisc = (errors as Record<string, any[]>)[firstKey]?.[0]; // Access the first error message safely
    }

    if (errorMessageResponse === "Too Many Attempts.") {
    }
    return Promise.reject({
      message: errorMessageResponse,
      errorDisc: errorDisc,
    });
  }
);

export { AxiosInstance };
