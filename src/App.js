import React, { useState, useEffect } from "react";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const [rules, setRules] = useState([
    { name: "Phone_Required", active: false },
    { name: "Website_Required", active: true },
    { name: "BillingCity_Required", active: true },
    { name: "Revenue_Positive", active: true },
    { name: "Account_Name_Length", active: true },
  ]);

  // YOUR SALESFORCE CONNECTED APP CLIENT ID
  const CLIENT_ID =
    "3MVG9dAEux2v1sLshn88Kl.CtnZ7RpvXuRDZ44juE3C6cP44sJGwciI95UQ1f9QajlieDb18W4w==";

  // YOUR VERCEL URL
  const REDIRECT_URI =
    "https://salesforce-validation-rule-manager2-iota.vercel.app";

  useEffect(() => {
    const hash = window.location.hash;

    if (hash.includes("access_token")) {
      setLoggedIn(true);
    }
  }, []);

  const loginToSalesforce = () => {
    const authUrl =
      `https://login.salesforce.com/services/oauth2/authorize` +
      `?response_type=token` +
      `&client_id=${CLIENT_ID}` +
      `&redirect_uri=${REDIRECT_URI}`;

    window.location.href = authUrl;
  };

  const toggleRule = (index) => {
    const updatedRules = [...rules];

    updatedRules[index].active = !updatedRules[index].active;

    setRules(updatedRules);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Salesforce Validation Rule Manager</h1>

      {!loggedIn ? (
        <button onClick={loginToSalesforce}>
          Login with Salesforce
        </button>
      ) : (
        <>
          <h2>Login Successful 🎉</h2>

          <h2>Validation Rules</h2>

          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {rules.map((rule, index) => (
                <tr key={index}>
                  <td>{rule.name}</td>

                  <td>
                    {rule.active ? "Active" : "Inactive"}
                  </td>

                  <td>
                    <button onClick={() => toggleRule(index)}>
                      Toggle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default App;