// Learning curve for JSX and node js fundamentals
import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';

const DependencyMap = () => {
  const [completed, setCompleted] = useState({});
  const [expanded, setExpanded] = useState({
    fundamentals: true,
    vanilla: true,
    node: true,
    advanced: false
  });

  const toggleComplete = (id) => {
    setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpand = (section) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const skills = {
    fundamentals: {
      title: "1. Core Fundamentals (Start Here)",
      color: "bg-blue-50 border-blue-300",
      items: [
        { id: 'html', name: 'HTML Basics', desc: 'Structure and semantic elements' },
        { id: 'css', name: 'CSS Basics', desc: 'Styling and layouts (Flexbox, Grid)' },
        { id: 'js-basics', name: 'JavaScript Fundamentals', desc: 'Variables, functions, arrays, objects' },
        { id: 'dom', name: 'DOM Manipulation', desc: 'querySelector, addEventListener, createElement' }
      ]
    },
    vanilla: {
      title: "2. Vanilla JS Dynamic Web Pages",
      color: "bg-green-50 border-green-300",
      prereq: ['html', 'css', 'js-basics', 'dom'],
      items: [
        { id: 'events', name: 'Event Handling', desc: 'Click, input, form events' },
        { id: 'dynamic', name: 'Dynamic Content', desc: 'Creating/removing elements, templates' },
        { id: 'fetch', name: 'Fetch API', desc: 'Making HTTP requests, handling JSON' },
        { id: 'storage', name: 'Local Storage', desc: 'Persisting data in browser' },
        { id: 'es6', name: 'Modern JavaScript', desc: 'Arrow functions, destructuring, modules' }
      ]
    },
    node: {
      title: "3. Node.js Backend",
      color: "bg-purple-50 border-purple-300",
      prereq: ['js-basics', 'es6'],
      items: [
        { id: 'node-basics', name: 'Node.js Basics', desc: 'Runtime, modules, npm' },
        { id: 'express', name: 'Express.js', desc: 'Building web servers and APIs' },
        { id: 'routing', name: 'Routing & Middleware', desc: 'Handling requests/responses' },
        { id: 'async', name: 'Async/Await', desc: 'Promises, async operations' },
        { id: 'files', name: 'File System', desc: 'Reading/writing files' }
      ]
    },
    advanced: {
      title: "4. Connecting Frontend & Backend",
      color: "bg-orange-50 border-orange-300",
      prereq: ['fetch', 'express', 'async'],
      items: [
        { id: 'api-design', name: 'REST APIs', desc: 'Designing endpoints' },
        { id: 'fullstack', name: 'Full Stack Integration', desc: 'Connecting your pages to Node server' },
        { id: 'database', name: 'Database Basics', desc: 'Optional: MongoDB, SQLite' }
      ]
    }
  };

  const checkPrereqs = (prereqs) => {
    if (!prereqs) return true;
    return prereqs.every(p => completed[p]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Learning Path</h1>
        <p className="text-gray-600 mb-4">Build dynamic websites with Vanilla JS + Node.js (no React needed!)</p>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-gray-700">
            <strong>💡 Tip:</strong> Check off items as you learn them. Prerequisites light up when you're ready!
          </p>
        </div>
      </div>

      {Object.entries(skills).map(([key, section]) => {
        const prereqsMet = checkPrereqs(section.prereq);
        const isExpanded = expanded[key];
        
        return (
          <div key={key} className={`mb-4 rounded-lg border-2 ${section.color} ${!prereqsMet ? 'opacity-50' : ''}`}>
            <button
              onClick={() => toggleExpand(key)}
              className="w-full p-4 flex items-center justify-between hover:bg-opacity-50 transition-all"
            >
              <div className="flex items-center gap-3">
                {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                <h2 className="text-xl font-bold text-gray-800">{section.title}</h2>
              </div>
              {!prereqsMet && (
                <span className="text-sm text-gray-500 font-medium">🔒 Complete prerequisites first</span>
              )}
            </button>
            
            {isExpanded && (
              <div className="px-4 pb-4 space-y-2">
                {section.items.map(item => (
                  <div
                    key={item.id}
                    onClick={() => prereqsMet && toggleComplete(item.id)}
                    className={`p-4 bg-white rounded-lg border-2 transition-all ${
                      prereqsMet ? 'cursor-pointer hover:shadow-md' : 'cursor-not-allowed'
                    } ${
                      completed[item.id] ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                        completed[item.id] ? 'bg-green-500 border-green-500' : 'border-gray-300'
                      }`}>
                        {completed[item.id] && <Check size={16} className="text-white" />}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${completed[item.id] ? 'text-green-700' : 'text-gray-800'}`}>
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3">📚 Recommended Resources</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>• <strong>MDN Web Docs</strong> - Best for JavaScript & DOM reference</li>
          <li>• <strong>JavaScript.info</strong> - Comprehensive JS tutorials</li>
          <li>• <strong>Node.js Docs</strong> - Official Node.js guide</li>
          <li>• <strong>freeCodeCamp</strong> - Hands-on projects</li>
        </ul>
      </div>
    </div>
  );
};

export default DependencyMap;
