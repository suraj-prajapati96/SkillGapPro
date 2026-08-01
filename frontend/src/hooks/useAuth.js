import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { studentApi } from "../api/studentApi";

export default function useAuth() {
  const { user, isLoaded, isSignedIn } = useUser();

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const syncUser = async () => {
      // ⏳ Wait for Clerk
      if (!isLoaded) return;

      // ❌ Not logged in
      if (!isSignedIn || !user || !user.id) {
        console.log("⏳ Waiting for user...");
        setLoading(false);
        return;
      }

      const email = user.primaryEmailAddress?.emailAddress;

      // ❌ Email missing
      if (!email) {
        console.error("❌ Email missing from Clerk");
        setLoading(false);
        return;
      }

      try {
        console.log("🔥 Syncing user:", user.id);

        const res = await studentApi.syncUser(user.id, {
          email,
          name: user.fullName || user.firstName || "User",
        });

        console.log("✅ Synced user:", res.data);

        setUserData(res.data);
      } catch (err) {
        console.error("❌ Sync failed:", err?.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    syncUser();
  }, [isLoaded, isSignedIn, user]);

  return {
    user,
    isLoaded,
    isSignedIn,
    userData,
    loading,
  };
}
