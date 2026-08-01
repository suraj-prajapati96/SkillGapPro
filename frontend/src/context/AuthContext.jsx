import { createContext, useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import api from "../api/axiosInstance";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const { user, isLoaded } = useUser();

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;

    if (!user) {
      setUserData(null);
      setLoading(false);
      return;
    }

    const syncUser = async () => {
      try {
        // 🔥 TRY GET USER
        const res = await api.get(`/user/${user.id}`);
        setUserData(res.data);
      } catch (err) {
        console.log("Fetch error:", err?.response?.status);

        // 🔥 IF NOT FOUND → CREATE USER
        if (err.response?.status === 404) {
          try {
            const newUser = {
              clerkId: user.id,
              email: user.primaryEmailAddress?.emailAddress,
              role: null,
              profileCompleted: false,
              isPro: false,
            };

            console.log("Creating new user...");

            const res = await api.post("/user/create", newUser);

            setUserData(res.data); // ✅ NO override needed
          } catch (e) {
            console.error("Create user failed:", e);
          }
        } else {
          console.error("Server error:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    syncUser();
  }, [user, isLoaded]);

  return (
    <AuthContext.Provider
      value={{
        userData,
        setUserData,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
