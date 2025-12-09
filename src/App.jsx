import React, { useState } from 'react';
import { Search, Filter, Download, TrendingUp, BarChart2, Globe } from 'lucide-react';

// Mock Database
const KEYWORD_DATABASE = [
  { id: 1, keyword: 'best running shoes 2025', volume: 45000, difficulty: 68, cpc: 2.50, intent: 'Commercial', industry: 'Fitness' },
  { id: 2, keyword: 'how to lose weight fast', volume: 120000, difficulty: 85, cpc: 1.20, intent: 'Informational', industry: 'Fitness' },
  { id: 3, keyword: 'yoga mats for beginners', volume: 12000, difficulty: 42, cpc: 1.80, intent: 'Commercial', industry: 'Fitness' },
  { id: 4, keyword: 'digital marketing agency', volume: 22000, difficulty: 75, cpc: 15.00, intent: 'Commercial', industry: 'Marketing' },
  { id: 5, keyword: 'seo tools free', volume: 18000, difficulty: 55, cpc: 4.50, intent: 'Informational', industry: 'Marketing' },
  { id: 6, keyword: 'social media strategy template', volume: 5400, difficulty: 35, cpc: 2.10, intent: 'Transactional', industry: 'Marketing' },
  { id: 7, keyword: 'vegan protein powder', volume: 33000, difficulty: 62, cpc: 3.20, intent: 'Commercial', industry: 'Health' },
  { id: 8, keyword: 'keto diet plan', volume: 90000, difficulty: 78, cpc: 1.50, intent: 'Informational', industry: 'Health' },
  { id: 9, keyword: 'iphone 16 pro max review', volume: 250000, difficulty: 90, cpc: 0.80, intent: 'Informational', industry: 'Tech' },
  { id: 10, keyword: 'buy gaming laptop', volume: 60000, difficulty: 72, cpc: 5.50, intent: 'Transactional', industry: 'Tech' },
  { id: 11, keyword: 'cloud hosting services', volume: 15000, difficulty: 82, cpc: 25.00, intent: 'Commercial', industry: 'Tech' },
  { id: 12, keyword: 'home decor ideas', volume: 110000, difficulty: 65, cpc: 1.10, intent: 'Informational', industry: 'Lifestyle' },
  { id: 13, keyword: 'sustainable fashion brands', volume: 8000, difficulty: 45, cpc: 2.80, intent: 'Commercial', industry: 'Lifestyle' },
  { id: 14, keyword: 'travel insurance quote', volume: 40000, difficulty: 88, cpc: 12.00, intent: 'Transactional', industry: 'Travel' },
  { id: 15, keyword: 'best places to visit in japan', volume: 22000, difficulty: 50, cpc: 1.90, intent: 'Informational', industry: 'Travel' },
];

const SeoFinder = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [results, setResults] = useState(KEYWORD_DATABASE);

  const handleSearch = () => {
    let filtered = KEYWORD_DATABASE;

    if (searchTerm) {
      filtered = filtered.filter(k => k.keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (selectedIndustry !== 'All') {
      filtered = filtered.filter(k => k.industry === selectedIndustry);
    }

    setResults(filtered);
  };

  const getDifficultyColor = (score) => {
    if (score < 40) return 'text-green-600 bg-green-100';
    if (score < 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getIntentColor = (intent) => {
    switch (intent) {
      case 'Informational': return 'text-blue-600 bg-blue-50';
      case 'Commercial': return 'text-purple-600 bg-purple-50';
      case 'Transactional': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const industries = ['All', ...new Set(KEYWORD_DATABASE.map(k => k.industry))];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Search className="w-8 h-8 text-teal-600" />
            SEO Keyword Finder
          </h1>
          <p className="mt-2 text-gray-600">
            Discover high-value keywords from our internal database without external APIs.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Enter keyword or topic..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            
            <div className="w-full md:w-48">
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
              >
                {industries.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={handleSearch}
              className="px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium"
            >
              Find Keywords
            </button>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
            <h2 className="font-bold text-gray-800">Results ({results.length})</h2>
            <button className="text-teal-600 hover:text-teal-800 text-sm font-medium flex items-center gap-2">
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
                <tr>
                  <th className="px-6 py-4">Keyword</th>
                  <th className="px-6 py-4">Intent</th>
                  <th className="px-6 py-4">Volume / Mo</th>
                  <th className="px-6 py-4">Difficulty</th>
                  <th className="px-6 py-4">CPC ($)</th>
                  <th className="px-6 py-4">Industry</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {results.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.keyword}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getIntentColor(item.intent)}`}>
                        {item.intent}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{item.volume.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${item.difficulty < 40 ? 'bg-green-500' : item.difficulty < 70 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                            style={{ width: `${item.difficulty}%` }}
                          ></div>
                        </div>
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${getDifficultyColor(item.difficulty)}`}>
                          {item.difficulty}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">${item.cpc.toFixed(2)}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm">{item.industry}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {results.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No keywords found matching your criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SeoFinder;
