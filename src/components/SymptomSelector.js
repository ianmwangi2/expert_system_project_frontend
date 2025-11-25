import React, { useState, useEffect } from "react";
import axios from "axios";

function SymptomSelector({ selectedSymptoms, setSelectedSymptoms }) {
  const [allSymptoms, setAllSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchSymptoms = async () => {
      const response = await axios.get("http://localhost:5000/diseases.json").catch(() => null);
      if (response && response.data) {
        const symptomsSet = new Set();
        response.data.diseases.forEach(disease => {
          disease.symptoms.forEach(sym => symptomsSet.add(sym));
        });
        setAllSymptoms([...symptomsSet]);
      } else {
        setAllSymptoms([
          "fever","cough","headache","chills","nausea","rash",
          "vomiting","fatigue","joint pain","shortness of breath"
        ]);
      }
    };
    fetchSymptoms();
  }, []);

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.find(s => s.name === symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s.name !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, { name: symptom, severity: "moderate" }]);
    }
  };

  const changeSeverity = (symptom, severity) => {
    setSelectedSymptoms(selectedSymptoms.map(s => {
      if (s.name === symptom) return { ...s, severity };
      return s;
    }));
  };

  const filteredSymptoms = allSymptoms.filter(symptom =>
    symptom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="symptom-selector-container">
      <input
        type="text"
        placeholder="Search symptoms..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="symptom-search"
      />
      <div className="symptom-list">
        {filteredSymptoms.map(symptom => {
          const selected = selectedSymptoms.find(s => s.name === symptom);
          return (
            <div key={symptom} className="symptom-item">
              <label>
                <input
                  type="checkbox"
                  checked={!!selected}
                  onChange={() => toggleSymptom(symptom)}
                />
                {symptom}
              </label>
              {selected && (
                <select
                  value={selected.severity}
                  onChange={e => changeSeverity(symptom, e.target.value)}
                >
                  <option value="mild">Mild</option>
                  <option value="moderate">Moderate</option>
                  <option value="severe">Severe</option>
                </select>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SymptomSelector;
