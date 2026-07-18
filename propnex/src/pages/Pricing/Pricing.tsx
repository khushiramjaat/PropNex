import "./Pricing.css";
import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";

const Pricing = () => {
 const plans = [
{
 listings:15,
 price:299,
 packageName:"Basic",
},
{
 listings:30,
 price:499,
 packageName:"Premium",
},
];

  const [selectedPlan, setSelectedPlan] =
    useState(15);

  const [amount, setAmount] =
    useState(299);

 const payNow = async () => {

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo") || "{}"
  );


  const credits =
    selectedPlan === 15 ? 15 : 30;


  const packageName =
    selectedPlan === 15
      ? "15 Listings"
      : "30 Listings";


  // payment ke baad abhi test ke liye direct add kar rahe hain

  try {

    const res = await fetch(
      "http://localhost:5000/api/auth/add-credits",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:
          `Bearer ${userInfo.token}`
        },
        body:JSON.stringify({
          credits,
          packageName
        })
      }
    );


    const data = await res.json();


    console.log(
      "CREDIT RESPONSE",
      data
    );


    if(res.ok){

      alert(
        "Package Activated Successfully"
      );


      // localStorage update

      userInfo.listingCredits =
      data.listingCredits;


      userInfo.packageName =
      data.packageName;


      localStorage.setItem(
        "userInfo",
        JSON.stringify(userInfo)
      );


      window.location.href="/dashboard";

    }


  }
  catch(error){

    console.log(error);

  }

};

  return (
        <>
      <Sidebar />
      <Header />
    <div className="pricing-page">
      <div className="payment-card">

        <div className="logo-box">
          <h2>🟢 PropNex</h2>
        </div>

        <h1>
          Top up your listings
        </h1>

        <p className="subtitle">
          One-time payment. Instant activation.
        </p>

        <div className="plans">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`plan ${
                selectedPlan === plan.listings
                  ? "active-plan"
                  : ""
              }`}
              onClick={() => {
                setSelectedPlan(
                  plan.listings
                );
                setAmount(plan.price);
              }}
            >

              {plan.listings === 30 && (
                <span className="best-value">
                  BEST VALUE
                </span>
              )}

              <h2>
                {plan.listings}
              </h2>

              <span className="listing-text">
                Listings
              </span>

              <h3>
                ₹{plan.price}
              </h3>

              <p>
                ₹
                {Math.round(
                  plan.price /
                    plan.listings
                )}
                /listing
              </p>

            </div>
          ))}

        </div>

        <ul className="feature-list">
  <li>✓ Post via WhatsApp instantly</li>
  <li>✓ No subscription — pay once</li>
  <li>✓ Dashboard, sharing, analytics</li>
</ul>

        <button
          className="pay-btn"
          onClick={payNow}
        >
          Proceed to Pay ₹{amount}
        </button>

      <small className="secure-text">
  🔒 Secured by Razorpay
</small>

      </div>
    </div>
    </>
  );
};

export default Pricing;