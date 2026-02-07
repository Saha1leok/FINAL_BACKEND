import React, { useState } from 'react';

const AIAssistant = () => {
  const [activeTab, setActiveTab] = useState('symptom');
  const [symptoms, setSymptoms] = useState('');
  const [diet, setDiet] = useState('');
  const [recipe, setRecipe] = useState('');
  const [results, setResults] = useState('');

  const handleAnalyzeSymptoms = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/ai/analyze-symptoms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ symptoms })
      });
      const data = await response.json();
      setResults(data.analysis || data.message);
    } catch (err) {
      setResults('Error analyzing symptoms. Please try again.');
    }
  };

  const handleGetDiet = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/ai/diet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ preferences: diet })
      });
      const data = await response.json();
      setResults(data.recommendations || data.message);
    } catch (err) {
      setResults('Error getting recommendations. Please try again.');
    }
  };

  const handleSuggestRecipe = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/ai/recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ ingredients: recipe })
      });
      const data = await response.json();
      setResults(data.recipe || data.message);
    } catch (err) {
      setResults('Error suggesting recipe. Please try again.');
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '30px 20px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>🤖 AI Assistant</h1>
        <p style={{ color: '#6B7280', marginBottom: '30px' }}>Get personalized health and cooking recommendations</p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '2px solid #e5e7eb' }}>
          {[
            { id: 'symptom', label: '🏥 Symptom Analysis' },
            { id: 'diet', label: '🥗 Diet Recommendations' },
            { id: 'recipe', label: '👨‍🍳 Recipe Suggestions' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 20px',
                background: 'none',
                border: 'none',
                fontWeight: '600',
                color: activeTab === tab.id ? '#3B82F6' : '#6B7280',
                cursor: 'pointer',
                borderBottom: activeTab === tab.id ? '3px solid #3B82F6' : 'none'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '30px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          {activeTab === 'symptom' && (
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Symptom Analysis</h2>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe your symptoms..."
                style={{
                  width: '100%',
                  minHeight: '150px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  marginBottom: '15px',
                  fontFamily: 'inherit',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={handleAnalyzeSymptoms}
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)',
                  color: 'white',
                  fontWeight: '600',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Analyze Symptoms
              </button>
            </div>
          )}

          {activeTab === 'diet' && (
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Diet Recommendations</h2>
              <textarea
                value={diet}
                onChange={(e) => setDiet(e.target.value)}
                placeholder="Tell us your dietary preferences and restrictions..."
                style={{
                  width: '100%',
                  minHeight: '150px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  marginBottom: '15px',
                  fontFamily: 'inherit',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={handleGetDiet}
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
                  color: 'white',
                  fontWeight: '600',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Get Recommendations
              </button>
            </div>
          )}

          {activeTab === 'recipe' && (
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Recipe Suggestions</h2>
              <textarea
                value={recipe}
                onChange={(e) => setRecipe(e.target.value)}
                placeholder="List ingredients you have..."
                style={{
                  width: '100%',
                  minHeight: '150px',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  marginBottom: '15px',
                  fontFamily: 'inherit',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={handleSuggestRecipe}
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
                  color: 'white',
                  fontWeight: '600',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Suggest Recipe
              </button>
            </div>
          )}

          {/* Results */}
          {results && (
            <div style={{
              marginTop: '30px',
              padding: '20px',
              background: '#F3F4F6',
              borderRadius: '8px',
              borderLeft: '4px solid #3B82F6'
            }}>
              <h3 style={{ fontWeight: '600', marginBottom: '10px' }}>Result:</h3>
              <p style={{ whiteSpace: 'pre-wrap', color: '#1F2937' }}>{results}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
