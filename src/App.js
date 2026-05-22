import React, { useEffect, useState } from "react";

function App() {

  const [accessToken, setAccessToken] = useState("");
  const [instanceUrl, setInstanceUrl] = useState("");
  const [validationRules, setValidationRules] = useState([]);

  useEffect(() => {

    const hash = window.location.hash;

    if (hash) {

      const params = new URLSearchParams(hash.substring(1));

      const token = params.get("access_token");
      const instance = params.get("instance_url");

      console.log("TOKEN:", token);
      console.log("INSTANCE:", instance);

      if (token) setAccessToken(token);
      if (instance) setInstanceUrl(instance);
    }

  }, []);

  // LOGIN
  const loginToSalesforce = () => {

    const clientId =
      "3MVG9dAEux2v1sLshn88Kl.CtnZ7RpvXuRDZ44juE3C6cP44sJGwciI95UQ1f9QajlieDb18W4w==";

    const redirectUri = "http://localhost:3000";

    const authUrl =
      `https://login.salesforce.com/services/oauth2/authorize?response_type=token&client_id=${clientId}&redirect_uri=${redirectUri}`;

    window.location.href = authUrl;
  };

  // GET VALIDATION RULES
  const fetchValidationRules = async () => {

    try {

      console.log("INSTANCE URL:", instanceUrl);
      console.log("ACCESS TOKEN:", accessToken);

      const response = await fetch(
        `${instanceUrl}/services/data/v59.0/tooling/query/?q=SELECT+Id,ValidationName,Active+FROM+ValidationRule`,
        {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Content-Type": "application/json"
          }
        }
      );

      const data = await response.json();

      console.log(data);

      if (data.records) {

        setValidationRules(data.records);

      } else {

        alert(JSON.stringify(data));

      }

    } catch (error) {

      console.log(error);

      alert("Failed to fetch");

    }
  };

  // TOGGLE RULE
  const toggleRule = async (ruleId, currentStatus) => {

    try {

      await fetch(
        `${instanceUrl}/services/data/v59.0/tooling/sobjects/ValidationRule/${ruleId}`,
        {
          method: "PATCH",
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            Active: !currentStatus
          })
        }
      );

      alert("Rule Updated");

      fetchValidationRules();

    } catch (error) {

      alert("Update Failed");

    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>Salesforce Validation Rule Manager</h1>

      {!accessToken ? (

        <button onClick={loginToSalesforce}>
          Login to Salesforce
        </button>

      ) : (

        <div>

          <h2>Login Successful 🎉</h2>

          <button onClick={fetchValidationRules}>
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

              {validationRules.map((rule) => (

                <tr key={rule.Id}>

                  <td>{rule.ValidationName}</td>

                  <td>
                    {rule.Active ? "Active" : "Inactive"}
                  </td>

                  <td>

                    <button
                      onClick={() =>
                        toggleRule(rule.Id, rule.Active)
                      }
                    >
                      Toggle
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );
}

export default App;