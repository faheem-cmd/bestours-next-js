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
      const response = await AxiosInstance.get(`api/users/`);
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
