import { Link } from "react-router-dom";
import { useEffect } from "react";
import API from "../../api/api";
import "./PaymentSuccess.css";

const PaymentSuccess = () => {

  useEffect(() => {

    const addPackage = async () => {
      try {
        const userInfo = JSON.parse(
          localStorage.getItem("userInfo") || "{}"
        );

        await API.post(
          "/auth/add-credits",
          {
            credits: 15,
            packageName: "15 Listings",
          },
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          }
        );

        console.log("Credits Added");

      } catch (error) {
        console.log(error);
      }
    };

    addPackage();

  }, []);

  return (
    <div className="success-page">
      <div className="success-card">

        <div className="success-icon">
          ✅
        </div>

        <h1>Payment Successful</h1>

        <p>
          Your listing package has been activated successfully.
        </p>

        <Link to="/dashboard">
          <button>
            Go To Dashboard
          </button>
        </Link>

      </div>
    </div>
  );
};

export default PaymentSuccess;