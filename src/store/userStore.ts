import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { StorageKey } from "../constants/Storage";
import { AuthService } from "../services";
import { authStorage, userStorage } from "../utils/storage";

export interface ApiUser {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

interface UserState {
  isAuthenticated: boolean;
  user: ApiUser | null;
  token: string | null;

  // Actions
  login: (params: { email: string; password: string }) => Promise<void>;
  register: (params: {
    name: string;
    email: string;
    password: string;
    image: { uri: string; type?: string; fileName?: string };
  }) => Promise<void>;
  logout: () => Promise<void>;
  getMe: () => Promise<void>;
  resetUserState: () => void;
}

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      ...initialState,

      login: async (params) => {
        try {
          const response = await AuthService.login(params);
          if (response.success && response.data) {
            await authStorage.set(
              StorageKey.AUTH_ACCESS_TOKEN,
              response.data.token,
            );
            set({
              user: response.data.user,
              token: response.data.token,
              isAuthenticated: true,
            });
          } else {
            throw new Error(response.message || "Login failed");
          }
        } catch (err: any) {
          set({ isAuthenticated: false });
          throw err;
        }
      },

      register: async (params) => {
        try {
          const response = await AuthService.register(params);
          if (response.success && response.data) {
            await authStorage.set(
              StorageKey.AUTH_ACCESS_TOKEN,
              response.data.token,
            );
            set({
              user: response.data.user,
              token: response.data.token,
              isAuthenticated: true,
            });
          } else {
            throw new Error(response.message || "Registration failed");
          }
        } catch (err: any) {
          set({ isAuthenticated: false });
          throw err;
        }
      },

      getMe: async () => {
        try {
          const response = await AuthService.getMe();
          if (response.success && response.data) {
            set({ user: response.data.user });
          } else {
            throw new Error(response.message || "Failed to fetch user");
          }
        } catch (err: any) {
          throw err;
        }
      },

      logout: async () => {
        try {
          await AuthService.logout();
        } catch (error) {
          console.warn(
            "Logout API failed, proceeding with local logout",
            error,
          );
        } finally {
          await authStorage.remove(StorageKey.AUTH_ACCESS_TOKEN);
          await userStorage.clearAll();
          set({ ...initialState });
        }
      },

      resetUserState: () => {
        void authStorage.remove(StorageKey.AUTH_ACCESS_TOKEN);
        void userStorage.clearAll();
        set(initialState);
      },
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          return userStorage.getString(name);
        },
        setItem: (name, value) => {
          return userStorage.set(name, value);
        },
        removeItem: (name) => {
          return userStorage.remove(name);
        },
      })),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token,
      }),
    },
  ),
);
