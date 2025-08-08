import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [symptoms, setSymptoms] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [medicalConditions, setMedicalConditions] = useState([]);

  // Fetch medical conditions on component mount
  useEffect(() => {
    const fetchConditions = async () => {
      try {
        const response = await Promise.resolve({ data: ["Headache", "Fever", "Cough", "Cold", "Fatigue"] });
        setMedicalConditions(response.data);
      } catch (error) {
        console.error("Error fetching medical conditions:", error);
      }
    };

    fetchConditions();
  }, []);

  const analyzeSymptoms = async () => {
    if (!symptoms.trim()) {
      alert("Please enter your symptoms");
      return;
    }

    setLoading(true);
    try {
      const response = await Promise.resolve({ data: { result: "Based on your symptoms, this may be a common cold." } });
      setAnalysis(response.data);
    } catch (error) {
      console.error("Error analyzing symptoms:", error);
      alert("Error analyzing symptoms. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "mild":
        return "text-green-600 bg-green-100";
      case "moderate":
        return "text-yellow-600 bg-yellow-100";
      case "severe":
        return "text-red-600 bg-red-100";
      default:
        return "text-blue-600 bg-blue-100";
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 70) return "text-red-600 bg-red-50";
    if (confidence >= 40) return "text-yellow-600 bg-yellow-50";
    return "text-green-600 bg-green-50";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MedCheck</h1>
                <p className="text-gray-600 text-sm">Medical Symptoms Checker</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div className="mb-10 lg:mb-0">
              <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
                Check Your 
                <span className="text-blue-600"> Symptoms</span>
              </h2>
              <p className="mt-6 text-xl text-gray-600 leading-8">
                Describe your symptoms in plain language and get instant analysis with potential conditions, precautions, and treatment suggestions.
              </p>
              <div className="mt-8 flex flex-wrap items-center space-x-4">
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Instant Analysis
                </div>
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Evidence-Based
                </div>
              </div>
            </div>
            <div className="lg:ml-10">
              <img 
                src="https://images.unsplash.com/photo-1659019479941-1fd644624339?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwaGVhbHRoY2FyZXxlbnwwfHx8Ymx1ZXwxNzU0NjM5ODg5fDA&ixlib=rb-4.1.0&q=85"
                alt="Medical Care" 
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms Input Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Describe Your Symptoms</h3>
              <p className="text-gray-600">Tell us how you're feeling in your own words. Be as detailed as possible.</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="symptoms" className="block text-lg font-medium text-gray-700 mb-3">
                  What symptoms are you experiencing?
                </label>
                <textarea
                  id="symptoms"
                  rows={6}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  placeholder="Example: I have a headache, feel nauseous, and have been running a fever since yesterday..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                />
              </div>
              
              <div className="flex justify-center">
                <button
                  onClick={analyzeSymptoms}
                  disabled={loading}
                  className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transition-all duration-200"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Analyze Symptoms
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {analysis && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Medical Disclaimer */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded-r-lg">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    <strong>Medical Disclaimer:</strong> {analysis.disclaimer}
                  </p>
                </div>
              </div>
            </div>

            {/* Extracted Symptoms */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Detected Symptoms</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.extracted_symptoms.map((symptom, index) => (
                  <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {symptom}
                  </span>
                ))}
              </div>
            </div>

            {/* Potential Conditions */}
            {analysis.potential_conditions && analysis.potential_conditions.length > 0 ? (
              <div className="space-y-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">Potential Conditions</h4>
                {analysis.potential_conditions.map((condition, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="p-6">
                      {/* Condition Header */}
                      <div className="flex items-center justify-between mb-4">
                        <h5 className="text-xl font-bold text-gray-900">{condition.condition}</h5>
                        <div className="flex items-center space-x-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(condition.severity)}`}>
                            {condition.severity}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(condition.confidence_score)}`}>
                            {condition.confidence_score}% match
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{condition.description}</p>

                      {/* Matched Symptoms */}
                      <div className="mb-6">
                        <h6 className="text-lg font-semibold text-gray-900 mb-2">Your Matching Symptoms:</h6>
                        <div className="flex flex-wrap gap-2">
                          {condition.matched_symptoms.map((symptom, idx) => (
                            <span key={idx} className="inline-flex items-center px-2 py-1 rounded-md text-sm bg-green-100 text-green-800">
                              ✓ {symptom}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Precautions */}
                        <div className="bg-blue-50 rounded-lg p-4">
                          <h6 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            Precautions
                          </h6>
                          <ul className="space-y-2">
                            {condition.precautions.map((precaution, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                <span className="text-blue-800">{precaution}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Treatments */}
                        <div className="bg-green-50 rounded-lg p-4">
                          <h6 className="text-lg font-semibold text-green-900 mb-3 flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                            Treatments
                          </h6>
                          <ul className="space-y-2">
                            {condition.treatments.map((treatment, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-green-600 mr-2">•</span>
                                <span className="text-green-800">{treatment}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">No Matching Conditions Found</h4>
                <p className="text-gray-600">{analysis.message}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">MedCheck</span>
              </div>
              <p className="text-gray-300">Medical symptoms checker for educational purposes only.</p>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-4">Important Notice</h5>
              <p className="text-gray-300 text-sm">This tool is for informational purposes only and should not replace professional medical advice. Always consult with a healthcare provider for accurate diagnosis and treatment.</p>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-4">Emergency</h5>
              <p className="text-gray-300 text-sm">If you are experiencing a medical emergency, please call emergency services immediately.</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400">
            <p>&copy; 2024 MedCheck. College Project - Educational Use Only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;