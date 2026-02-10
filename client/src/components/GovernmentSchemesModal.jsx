import React, { useEffect, useState } from "react";

export default function GovernmentSchemesModal() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSchemes() {
      try {
        const response = await fetch(
          "https://api.data.gov.in/resource/YOUR_VALID_DATASET_ID?api-key=YOURKEY&format=json&limit=5"
        );
        const data = await response.json();

        let fetched = [];
        if (data?.records?.length > 0) {
          fetched = data.records.map(item => ({
            scheme_name: item["scheme_name"] || item["title"] || "Government Scheme",
            description: item["description"] || "Description not available.",
            link: item["link"] || "https://www.india.gov.in/"
          }));
        }

        const fallback = [
          {
            scheme_name: "PM-KISAN Samman Nidhi",
            description: "Provides ₹6,000/year income support to farmers.",
            link: "https://pmkisan.gov.in/"
          },
          {
            scheme_name: "Pradhan Mantri Fasal Bima Yojana",
            description: "Crop insurance protection scheme.",
            link: "https://pmfby.gov.in/"
          },
          {
            scheme_name: "Soil Health Card Scheme",
            description: "Free soil testing & nutrient recommendations.",
            link: "https://soilhealth.dac.gov.in/"
          },
          {
            scheme_name: "Kisan Credit Card (KCC)",
            description: "Short-term credit support for farmers.",
            link: "https://www.india.gov.in/spotlight/kisan-credit-card"
          },
          {
            scheme_name: "Paramparagat Krishi Vikas Yojana (PKVY)",
            description: "Promotes organic farming through incentives.",
            link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx"
          }
        ];

        setSchemes(fetched.length ? fetched : fallback);
      } catch (error) {
        console.error("Error fetching schemes:", error);
        const fallback = [
  {
    scheme_name: "PM-KISAN Samman Nidhi",
    description: "Provides ₹6,000/year income support to farmers.",
    link: "https://www.india.gov.in/pm-kisan-samman-nidhi"
  },
  {
    scheme_name: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance protection scheme.",
    link: "https://pmfby.gov.in/"
  },
  {
    scheme_name: "Soil Health Card Scheme",
    description: "Free soil testing & nutrient recommendations.",
    link: "https://soilhealth.dac.gov.in/"
  },
   {
    scheme_name: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
    description: "Ensures water conservation and efficient irrigation for better productivity.",
    link: "https://pmksy.gov.in/"
  },
  {
    scheme_name: "Paramparagat Krishi Vikas Yojana (PKVY)",
    description: "Promotes organic farming through incentives.",
    link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx"
  }
];

        setSchemes(fallback);
      } finally {
        setLoading(false);
      }
    }

    fetchSchemes();
  }, []);

  if (loading) {
    return <p style={{ color: "white", textAlign: "center" }}>Fetching latest government schemes...</p>;
  }

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {schemes.map((s, i) => (
        <div key={i} style={{ padding: "1rem", background: "rgba(46, 204, 113, 0.05)", border: "1px solid rgba(46, 204, 113, 0.2)", borderRadius: "8px" }}>
          <h4 style={{ color: "#4ade80", marginBottom: "0.5rem" }}>{s.scheme_name}</h4>
          <p style={{ color: "#FFFFFF", marginBottom: "0.5rem", fontSize: "0.9rem", lineHeight: "1.4" }}>{s.description}</p>
          <a href={s.link} target="_blank" rel="noopener noreferrer" style={{ color: "#2ECC71", textDecoration: "underline", fontWeight: 600, fontSize: "0.9rem" }}>Apply Now →</a>
        </div>
      ))}
    </div>
  );
}
