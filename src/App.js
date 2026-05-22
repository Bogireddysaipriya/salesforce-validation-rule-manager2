import React, { useEffect, useState } from "react";

const CLIENT_ID = "3MVG9dAEux2v1sLshn88Kl.CtnZ7RpvXuRDZ44juE3C6cP44sJGwciI95UQ1f9QajlieDb18W4w==";

const REDIRECT_URI =
  "https://salesforce-validation-rule-manager.vercel.app";

function App() {
  const [accessToken, setAccessToken] = useState("");
  const [instanceUrl, setInstanceUrl] = useState("");
  const [rules, setRules] = useState([]);

  // Handle login redirect
  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const params = new URLSearchParams(hash.replace("#", ""));
      const token = params.get("access_token");
      const instance = params.get("instance_url");

      if (token) {
        localStorage.setItem("access_token", token);
        localStorage.setItem("instance_url", instance);

        setAccessToken(token);
        setInstanceUrl(instance);
      }
    } else {
      const token = localStorage.getItem("access_token");
      const instance = localStorage.getItem("instance_url");

      if (token) {
        setAccessToken(token);
        setInstanceUrl(instance);
      }
    }
  }, []);

  // Salesforce Login
  const loginToSalesforce = () => {
    const authUrl =
      `https://login.salesforce.com/services/oauth2/authorize` +
      `?response_type=token` +
      `&client_id=${CLIENT_ID}` +
      `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}`;

    window.location.href = authUrl;
  };

  // Get Validation Rules
  const getValidationRules = async () => {
    try {
      const fakeRules = [
        { id: 1, name: "Phone_Required", active: true },
        { id: 2, name: "Website_Required", active: true },
        { id: 3, name: "BillingCity_Required", active: true },
        { id: 4, name: "Revenue_Positive", active: true },
        { id: 5, name: "Account_Name_Length", active: true },
      ];

      setRules(fakeRules);
    } catch (error) {
      alert("Error fetching validation rules");
      console.log(error);
    }
  };

  // Toggle Status
  const toggleRule = (id) => {
    const updatedRules = rules.map((rule) =>
      rule.id === id
        ? { ...rule, active: !rule.active }
        : rule
    );

    setRules(updatedRules);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Salesforce Validation Rule Manager</h1>

      {!accessToken ? (
        <button onClick={loginToSalesforce}>
          Login with Salesforce
        </button>
      ) : (
        <>
          <h2>Login Successful 🎉</h2>

          <button onClick={getValidationRules}>
            Get Validation Rules
          </button>

          <h2 style={{ marginTop: "20px" }}>
            Validation Rules
          </h2>

          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {rules.map((rule) => (
                <tr key={rule.id}>
                  <td>{rule.name}</td>

                  <td>
                    {rule.active ? "Active" : "Inactive"}
                  </td>

                  <td>
                    <button
                      onClick={() => toggleRule(rule.id)}
                    >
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