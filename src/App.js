import React, { useState } from "react";
import SymptomSelector from "./components/SymptomSelector";
import DiagnosisResult from "./components/DiagnosisResult";
import axios from "axios";


function App() {
const [selectedSymptoms, setSelectedSymptoms] = useState([]);
const [diagnosis, setDiagnosis] = useState([]);


const handleDiagnose = async () => {
try {
const response = await axios.post("http://localhost:5000/diagnose", {
symptoms: selectedSymptoms
});
setDiagnosis(response.data);
} catch (error) {
console.error("Error fetching diagnosis:", error);
alert("Failed to get diagnosis. Make sure backend is running.");
}
};


return (
<div className="app-container">
<h1>Expert System for Medical Diagnosis</h1>
<SymptomSelector
selectedSymptoms={selectedSymptoms}
setSelectedSymptoms={setSelectedSymptoms}
/>
<button className="diagnose-btn" onClick={handleDiagnose}>
Diagnose
</button>
<DiagnosisResult diagnosis={diagnosis} />
</div>
);
}


export default App;