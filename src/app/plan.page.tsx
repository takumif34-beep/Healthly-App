'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface PlanRecommendation {
  category: string;
  items: string[];
}

export default function PlanPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<PlanRecommendation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const answersStr = localStorage.getItem('backPainAnswers');
    if (!answersStr) {
      router.push('/intake/back');
      return;
    }

    const answers = JSON.parse(answersStr);
    const generatedPlan = generatePlan(answers);
    setPlan(generatedPlan);
    setLoading(false);
  }, [router]);

  const generatePlan = (answers: Record<string, string>): PlanRecommendation[] => {
    const recommendations: PlanRecommendation[] = [];

    recommendations.push({
      category: 'General Education',
      items: [
        'Most back discomfort improves with time and self-care measures',
        'Staying active is generally better than prolonged bed rest',
        'Good posture and ergonomics can support back health',
        'Stress management may help reduce muscle tension',
      ],
    });

    if (answers.activity === 'Sedentary (mostly sitting)') {
      recommendations.push({
        category: 'Movement & Activity',
        items: [
          'Consider gentle stretching throughout the day',
          'Short walks may help maintain mobility',
          'Ergonomic workspace setup may reduce strain',
          'Consult a physical therapist for personalized exercise guidance',
        ],
      });
    } else {
      recommendations.push({
        category: 'Movement & Activity',
        items: [
          'Continue staying active within comfort levels',
          'Consider low-impact activities like swimming or walking',
          'Listen to your body and avoid activities that increase discomfort',
          'Warm up before exercise and cool down after',
        ],
      });
    }

    recommendations.push({
      category: 'Natural Approaches (Educational)',
      items: [
        'Heat or cold therapy: Some find relief with heating pads or ice packs (use as directed)',
        'Magnesium: May support muscle relaxation (follow product label, consult your clinician)',
        'Turmeric/Curcumin: Traditional use for wellness support (per label, consult clinician)',
        'Omega-3 fatty acids: Support general health (per label, consult clinician)',
        'Note: All supplement recommendations are general education only',
      ],
    });

    recommendations.push({
      category: 'Mind-Body Practices',
      items: [
        'Gentle yoga or tai chi may promote flexibility and relaxation',
        'Deep breathing exercises can help manage stress',
        'Meditation or mindfulness practices may support overall wellness',
        'Consider working with qualified instructors for proper technique',
      ],
    });

    if (answers.severity === '7-10 (Severe)' || answers.duration === 'More than 6 weeks') {
      recommendations.push({
        category: 'Professional Support Recommended',
        items: [
          'Consult a healthcare provider for evaluation',
          'Consider physical therapy for personalized treatment',
          'A chiropractor or osteopath may offer additional perspectives',
          'Imaging studies may be warranted in some cases',
        ],
      });
    }

    recommendations.push({
      category: 'When to Seek Medical Care',
      items: [
        'Pain that worsens or does not improve after several weeks',
        'Pain accompanied by fever, unexplained weight loss, or other systemic symptoms',
        'New numbness, tingling, or weakness',
        'Any sudden severe pain or trauma',
        'Loss of bowel or bladder control (emergency)',
      ],
    });

    return recommendations;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your educational plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            {/* Replace BookOpen icon with a native SVG to fix the "Cannot find name 'BookOpen'" error */}
            <span className="w-10 h-10 text-emerald-600 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75C2.25 5.231 3.481 4 5 4h5.25v16H5a2.25 2.25 0 01-2.25-2.25V6.75zm15.75-2.75h-5.25v16H19a2.25 2.25 0 002.25-2.25V6.75C21.25 5.231 20.019 4 18.5 4z"
                />
              </svg>
            </span>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Your Educational Plan</h1>
              <p className="text-gray-600">General wellness guidance based on your responses</p>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-8 rounded">
            <div className="flex gap-3">
              {/* Replace AlertCircle icon with native SVG to fix the "Cannot find name 'AlertCircle'" error */}
              <span className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4m0 4h.01" />
                </svg>
              </span>
              <div className="text-sm text-amber-900">
                <p className="font-semibold mb-1">Educational Information Only</p>
                <p>This plan provides general education and is not medical advice. Always consult healthcare professionals before starting any new supplement, exercise, or treatment regimen. Supplement dosing should follow product labels and your clinician's guidance.</p>
              </div>
            </div>
          </div>

          {plan.map((section, idx) => (
            <div key={idx} className="mb-8 last:mb-0">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-sm">
                  {idx + 1}
                </span>
                {section.category}
              </h2>
              <ul className="space-y-3">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex gap-3 text-gray-700">
                    <span className="text-emerald-500 font-bold mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => router.push('/')}
            className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors font-semibold flex items-center justify-center gap-2"
          >
            {/* Replaced <Home /> with native SVG to fix "Cannot find name 'Home'" */}
            <span className="w-5 h-5 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.75 12 4l9 6.75M4.5 10V19a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 22V12h6v10" />
              </svg>
            </span>
            Home
          </button>
          <button
            onClick={() => router.push('/checkin')}
            className="flex-1 bg-emerald-600 text-white py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center justify-center gap-2"
          >
            {/* Replaced <Activity /> with native SVG to fix props issue */}
            <span className="w-5 h-5 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.962 6.721A9.01 9.01 0 0 0 12 3a9 9 0 1 0 7.998 4.637M16.5 3.75V7.5m0 0h3.75m-3.75 0 4.486 4.486"/>
              </svg>
            </span>
            Daily Check-in
          </button>
        </div>
      </div>
    </div>
  );
}