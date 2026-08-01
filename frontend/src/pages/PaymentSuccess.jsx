// import { useEffect, useContext, useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { toast } from "react-hot-toast";

// import { AuthContext } from "../context/AuthContext";
// import { paymentApi } from "../api/allApis";
// import api from "../api/axiosInstance";

// export default function PaymentSuccess() {
//   const navigate = useNavigate();
//   const { userData } = useContext(AuthContext);
//   const dbUser = userData;

//   const [searchParams] = useSearchParams();
//   const [loading, setLoading] = useState(true);

//   const razorpay_payment_id = searchParams.get("payment_id");
//   const razorpay_order_id = searchParams.get("order_id");
//   const razorpay_signature = searchParams.get("signature");

//   useEffect(() => {
//     if (!dbUser) return;

//     const verifyAndUpgrade = async () => {
//       try {
//         // 🔥 1. Verify payment with backend
//         await paymentApi.verifyPayment({
//           razorpayPaymentId: razorpay_payment_id,
//           razorpayOrderId: razorpay_order_id,
//           razorpaySignature: razorpay_signature,
//         });

//         // 🔥 2. Upgrade user
//         await api.patch(`/students/${dbUser.id}/upgrade`);

//         toast.success("🎉 Payment successful! You are now PRO");

//         // 🔥 3. Redirect after delay
//         setTimeout(() => {
//           navigate("/student");
//         }, 2000);
//       } catch (err) {
//         console.error(err);
//         toast.error("Payment verification failed ❌");
//         navigate("/upgrade");
//       } finally {
//         setLoading(false);
//       }
//     };

//     verifyAndUpgrade();
//   }, [dbUser]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
//       <div className="bg-white rounded-2xl shadow-md p-8 text-center max-w-md w-full">
//         {loading ? (
//           <>
//             <h2 className="text-xl font-semibold mb-2">
//               Processing Payment...
//             </h2>
//             <p className="text-gray-500 text-sm">
//               Please wait while we verify your payment
//             </p>
//           </>
//         ) : (
//           <>
//             <h2 className="text-2xl font-bold text-green-600 mb-2">
//               🎉 Payment Successful
//             </h2>

//             <p className="text-gray-600 text-sm mb-4">
//               Your account has been upgraded to PRO
//             </p>

//             <button
//               onClick={() => navigate("/student")}
//               className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
//             >
//               Go to Dashboard 🚀
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axiosInstance";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const paymentId = params.get("payment_id");

  useEffect(() => {
    const upgradeUser = async () => {
      try {
        await api.patch("/students/upgrade"); // your API

        console.log("Payment success:", paymentId);

        setTimeout(() => {
          navigate("/student");
        }, 2000);
      } catch (err) {
        console.error(err);
      }
    };

    upgradeUser();
  }, []);

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold text-green-600">
        Payment Successful 🎉
      </h2>
      <p>Upgrading your account...</p>
    </div>
  );
}
