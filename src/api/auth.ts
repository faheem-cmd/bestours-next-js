import { createMutation, createQuery } from "react-query-kit";
import { AxiosInstance } from "./axios";
import { AxiosError } from "axios";
export const useSignInWithEmail = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post("api/login/", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const useGetUserProfile = createQuery<any, any, AxiosError>({
  queryKey: ["profile"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/profile/`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const getAllUsers = createQuery<any, any, AxiosError>({
  queryKey: ["users"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(
        `api/users?page=${params?.page}&limit=${params.search ? 10000000 : 10}${params?.search ? `&search=${params.search}` : ""
        }`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const createUser = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post("api/signup/", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const deleteUser = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.delete(
        `api/users/${variables?.userId}`
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const updateProfile = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.put("api/user/profile", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const getUserOffer = createQuery<any, any, AxiosError>({
  queryKey: ["offers"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/offer/${params?.userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const updateDiscount = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post("api/offer/", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const createTravelPackage = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post(
        "api/create-package",
        variables
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const getUserPackagesById = createQuery<any, any, AxiosError>({
  queryKey: ["user-packages"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/package/${params?.userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const getUserReferral = createQuery<any, any, AxiosError>({
  queryKey: ["user-referral"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(
        `api/referral/${params?.userId}`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const updatePackage = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.put("api/update-package", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const deletePackage = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.delete(
        `api/delete-package/${variables?.id}`
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const deleteReferral = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.delete(
        `api/delete-referral/${variables?.id}`
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});
export const getUserPackageDetails = createQuery<any, any, AxiosError>({
  queryKey: ["offers-package"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/user-package/`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const getMyReferrals = createQuery<any, any, AxiosError>({
  queryKey: ["my-refferals"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/referrals/`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const useSendOtp = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post("api/send-otp", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const useVerifyOtp = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post("api/verify-otp", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const useResetPassword = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post(
        "api/reset-password",
        variables
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const useSubmitContactForm = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post("api/send-mail", variables);
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const createReferal = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post(
        "api/create-referral",
        variables
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const updateReferral = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.put(
        "api/update-referral",
        variables
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const useMailInvoice = createMutation<any, any, any, any>({
  mutationFn: async (variables) => {
    try {
      const response = await AxiosInstance.post(
        `api/invoice/send-mail`,
        variables
      );
      return response.data;
    } catch (error: any) {
      let message = error?.message;
      let errorDisc = error?.errorDisc;
      throw { message, errorDisc };
    }
  },
});

export const getUpcomingPackages = createQuery<any, any, AxiosError>({
  queryKey: ["upcomingPackages"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(
        `api/upcoming?page=${params?.page}&limit=${params.search ? 10000000 : 10
        }${params?.search ? `&search=${params.search}` : ""}`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});


export const getMonthlyReport = createQuery<any, any, AxiosError>({
  queryKey: ["monthly-report"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/reports/packages/monthly?year=${params?.year}&month=${params?.month}&page=${params?.page}&limit=10${params?.salesPerson ? `&salesPerson=${params.salesPerson}` : ""}&type=${params?.dateType || "lead"}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});


export const getPackageSummary = createQuery<any, any, AxiosError>({
  queryKey: ["package-summary"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/packages/summary?year=${params?.year}&month=${params?.month}${params?.salesPerson ? `&salesPerson=${params.salesPerson}` : ""}&type=${params?.dateType || "lead"}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});



export const getDashboardSummary = createQuery<any, any, AxiosError>({
  queryKey: ["dashboard-summary"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/dashboard-summary`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});
export const getEmployeeSummaryReport = createQuery<any, any, AxiosError>({
  queryKey: ["employee-summary-report"],
  fetcher: async (params: any) => {
    try {
      const response = await AxiosInstance.get(`api/getEmployeeSummaryReport`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});

export const getEmployeeMonthlyDetails = createQuery<any, any, AxiosError>({
  queryKey: ["employee-monthly-details"],
  fetcher: async (params: any) => {
    try {
      let url = `api/reports/monthly-details?salesPerson=${params?.salesPerson}`;
      if (params?.year) url += `&year=${params.year}`;
      if (params?.month) url += `&month=${params.month}`;
      if (params?.page) url += `&page=${params.page}`;
      if (params?.limit) url += `&limit=${params.limit}`;

      const response = await AxiosInstance.get(url);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
});




