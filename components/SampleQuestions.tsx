import React from 'react';

interface SampleQuestionsProps {
  onQuestionClick: (question: string) => void;
  disabled: boolean;
}

const sampleQueries = [
  "Compare the average annual rainfall in Maharashtra and Karnataka for the last 5 available years. In parallel, list the top 3 most produced food grain crops in each state during the same period, citing all data sources.",
  "Identify the district in Uttar Pradesh with the highest production of Wheat in the most recent year available. Compare that with the district with the lowest production of Wheat in Punjab.",
  "Analyze the production trend of Rice in West Bengal over the last decade. Correlate this with rainfall data for the same period and summarize the apparent impact.",
  "A policy advisor wants to promote millets over sugarcane in the Marathwada region of Maharashtra. Based on historical data from the last 10 years, what are three compelling data-backed arguments to support this policy? Synthesize data from both climate and agricultural sources.",
  "What were the top 5 vegetable-producing states in India for the most recent year available, and what was their total output in tonnes?",
  "Show the production trends for the three main pulses (Tur, Urad, Moong) in Madhya Pradesh over the last 7 years.",
  "Which Indian state has the largest certified area under organic farming? Provide the area in hectares from the latest data.",
  "Compare the average yield (kg/hectare) of cotton in Gujarat and Maharashtra for the last 5 years."
];

const SampleQuestions: React.FC<SampleQuestionsProps> = ({ onQuestionClick, disabled }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Welcome to Project Samarth!</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        You can ask me complex questions about India's agricultural and climate data. I will use live information from <code className="bg-gray-200 dark:bg-gray-600 text-sm p-1 rounded">data.gov.in</code> to find answers and cite my sources.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {sampleQueries.map((q, i) => (
          <button
            key={i}
            onClick={() => onQuestionClick(q)}
            disabled={disabled}
            className="text-left p-3 bg-gray-50 dark:bg-gray-700 hover:bg-brand-light dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <p className="text-sm font-medium text-brand-primary dark:text-brand-light">{q}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SampleQuestions;