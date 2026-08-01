import { useState, useContext } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axiosInstance";

// 🔥 CONFIG
const USE_RAZORPAY = true;
const SHOW_TEST_BUTTON = false;

export default function UpgradePage() {
  const {
    userData,
    setUserData,
    loading: authLoading,
  } = useContext(AuthContext); // ✅ FIX
  const dbUser = userData;

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // 🔥 LOADING STATES
  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!dbUser) {
    return (
      <div className="h-screen flex items-center justify-center">
        Login required 🚀
      </div>
    );
  }

  // 🔥 PAYMENT FUNCTION
  const handleRazorpayUpgrade = async () => {
    try {
      setLoading(true);

      // ✅ STEP 1: CREATE ORDER
      const { data } = await api.post("/payments/create-order", {
        amount: 4900,
      });

      console.log("ORDER DATA:", data);

      if (!data?.orderId) {
        toast.error("Order creation failed ❌");
        return;
      }

      if (!window.Razorpay) {
        toast.error("Razorpay not loaded ❌");
        return;
      }

      // ✅ STEP 2: OPTIONS
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: "INR",
        name: "SkillGapPro",
        description: "Upgrade to Pro",
        order_id: data.orderId,

        handler: async function (response) {
          try {
            console.log("PAYMENT RESPONSE:", response);

            // ✅ VERIFY
            const verifyRes = await api.post("/payments/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userId: dbUser.id,
            });

            console.log("VERIFY RESPONSE:", verifyRes.data);

            // ✅ UPGRADE USER
            await api.patch(`/user/students/${dbUser.id}/upgrade`);

            // ✅ UPDATE STATE
            setUserData((prev) => ({
              ...prev,
              isPro: true,
            }));

            toast.success("Payment successful 🎉");

            // ✅ REDIRECT
            navigate("/student");
          } catch (err) {
            console.error("VERIFY ERROR:", err);
            toast.error("Payment verification failed ❌");
          }
        },

        modal: {
          ondismiss: function () {
            console.log("Payment popup closed");
            toast("Payment cancelled");
          },
        },
      };

      console.log("RAZORPAY OPTIONS:", options);

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("PAYMENT ERROR:", err);
      toast.error("Payment failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-5xl w-full">
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold">
            Upgrade to <span className="text-indigo-600">Pro</span>
          </h1>
          <p className="text-gray-500 mt-2">Unlock premium features 🚀</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* FREE PLAN */}
          <div
            onClick={() => setSelectedPlan("FREE")}
            className={`bg-white rounded-xl p-6 border cursor-pointer ${
              selectedPlan === "FREE"
                ? "border-indigo-600 bg-indigo-50"
                : "border-gray-200"
            }`}
          >
            <h2 className="text-lg font-semibold mb-2">Free Plan</h2>
            <p className="text-2xl font-bold mb-4">₹0</p>

            <ul className="text-sm space-y-2 mb-6 text-gray-600">
              <li>• 1 Assessment / month</li>
              <li>• Basic analytics</li>
              <li>• Limited features</li>
            </ul>

            <button
              onClick={() => {
                setSelectedPlan("FREE");
                toast.success("You are on Free Plan");
                navigate("/student");
              }}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg w-full hover:bg-gray-200"
            >
              {dbUser?.isPro ? "Switch to Free" : "Current Plan"}
            </button>
          </div>

          {/* PRO PLAN */}
          <div
            onClick={() => setSelectedPlan("PRO")}
            className={`bg-white rounded-xl p-6 border cursor-pointer relative ${
              selectedPlan === "PRO"
                ? "border-indigo-600 bg-indigo-50"
                : "border-gray-200"
            }`}
          >
            <span className="absolute top-2 right-3 text-xs bg-indigo-600 text-white px-2 py-1 rounded">
              BEST VALUE
            </span>

            <h2 className="text-lg font-semibold mb-2">⚡ Pro Plan</h2>
            <p className="text-2xl font-bold text-indigo-600 mb-4">₹49</p>

            <ul className="text-sm space-y-2 mb-6 text-gray-700">
              <li>✓ Unlimited assessments</li>
              <li>✓ Full analytics</li>
              <li>✓ Job priority</li>
              <li>✓ Download reports</li>
            </ul>

            <button
              onClick={handleRazorpayUpgrade}
              disabled={loading || dbUser?.isPro}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg w-full hover:bg-indigo-700"
            >
              {loading
                ? "Processing..."
                : dbUser?.isPro
                  ? "Already Pro ⚡"
                  : "Upgrade 🚀"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
