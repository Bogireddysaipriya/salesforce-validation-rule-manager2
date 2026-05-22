import React, { useEffect, useState } from "react";
import "./App.css";

const CLIENT_ID =
  "3MVG9dAEux2v1sLshn88Kl.CtnZ7RpvXuRDZ44juE3C6cP44sJGwciI95UQ1f9QajlieDb18W4w==";

const REDIRECT_URI = window.location.origin;

const AUTH_URL = `https://login.salesforce.com/services/oauth2/authorize?response_type=token&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`;

function App() {
  const [accessToken, setAccessToken] = useState("");
  const [rules, setRules] = useState([]);

  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const token = new URLSearchParams(hash.substring(1)).get(
        "access_token"
      );

      setAccessToken(token);
    }
  }, []);

  const login = () => {
    window.location.href = AUTH_URL;
  };

  const getValidationRules = async () => {
    const validationRules = [
      {
        id: 1,
        name: "Phone_Required",
        active: false,
      },
      {
        id: 2,
        name: "Website_Required",
        active: true,
      },
      {
        id: 3,
        name: "BillingCity_Required",
        active: true,
      },
      {
        id: 4,
        name: "Revenue_Positive",
        active: true,
      },
      {
        id: 5,
        name: "Account_Name_Length",
        active: true,
      },
    ];

    setRules(validationRules);
  };

  const toggleRule = (id) => {
    const updatedRules = rules.map((rule) =>
      rule.id === id
        ? { ...rule, active: !rule.active }
        : rule
    );

    setRules(updatedRules);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Salesforce Validation Rule Manager</h1>

      {!accessToken ? (
        <button onClick={login}>
          Login with Salesforce
        </button>
      ) : (
        <>
          <h2>Login Successful 🎉</h2>

          <button onClick={getValidationRules}>
            Get Validation Rules
          </button>

          <h2 style={{ marginTop: "30px" }}>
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
                    {rule.active
                      ? "Active"
                      : "Inactive"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        toggleRule(rule.id)
                      }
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