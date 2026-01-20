'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
// @ts-ignore
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';

interface Question {
  id: string;
  text: string;
  type: 'yesno' | 'choice';
  options?: string[];
  redFlag?: string;
}

const QUESTIONS: Question[] = [
  {
    id: 'duration',
    text: 'How long have you been experiencing back discomfort?',
    type: 'choice',
    options: ['Less than 2 weeks', '2-6 weeks', 'More than 6 weeks'],
  },
  {
    id: 'severity',
    text: 'On a scale of 1-10, how would you rate your discomfort?',
    type: 'choice',
    options: ['1-3 (Mild)', '4-6 (Moderate)', '7-10 (Severe)'],
  },
  {
    id: 'trauma',
    text: 'Did your back pain start after a significant injury or trauma?',
    type: 'yesno',
    redFlag: 'Recent trauma requires immediate medical evaluation. Please consult a healthcare provider.',
  },
  {
    id: 'numbness',
    text: 'Are you experiencing numbness, tingling, or weakness in your legs?',
    type: 'yesno',
    redFlag: 'Neurological symptoms require immediate medical attention. Please see a doctor right away.',
  },
  {
    id: 'bowel',
    text: 'Are you experiencing loss of bowel or bladder control?',
    type: 'yesno',
    redFlag: 'This is a medical emergency. Please seek immediate emergency care (call 911).',
  },
  {
    id: 'fever',
    text: 'Do you have a fever or unexplained weight loss?',
    type: 'yesno',
    redFlag: 'These symptoms may indicate a serious condition. Please consult a healthcare provider immediately.',
  },
  {
    id: 'location',
    text: 'Where is your discomfort primarily located?',
    type: 'choice',
    options: ['Lower back', 'Upper back', 'Both areas'],
  },
  {
    id: 'activity',
    text: 'What best describes your typical physical activity level?',
    type: 'choice',
    options: ['Sedentary (mostly sitting)', 'Moderately active', 'Very active'],
  },
];

export default function BackIntakePage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [redFlag, setRedFlag] = useState<string | null>(null);

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (answer: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);

    if (currentQuestion.redFlag && answer === 'Yes') {
      setRedFlag(currentQuestion.redFlag);
      return;
    }

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      localStorage.setItem('backPainAnswers', JSON.stringify(newAnswers));
      router.push('/plan');
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      router.push('/');
    }
  };

  if (redFlag) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-red-900">Medical Attention Needed</h1>
              <p className="text-red-700">Please seek professional care</p>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-6">
            <p className="text-red-900 text-lg font-semibold mb-2">{redFlag}</p>
            <p className="text-red-800 text-sm">This app cannot provide guidance for your situation. Professional medical evaluation is essential.</p>
          </div>

          <div className="space-y-3">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">For emergencies:</p>
              <p className="text-2xl font-bold text-red-600">Call 911</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-900 mb-2">For urgent care:</p>
              <p className="text-gray-700">Visit your local emergency room or urgent care center</p>
            </div>
          </div>

          <button
            onClick={() => router.push('/')}
            className="mt-8 w-full bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors font-semibold"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
      <div className="max-w-3xl mx-auto py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-gray-600">
                Question {currentIndex + 1} of {QUESTIONS.length}
              </h2>
              <span className="text-sm text-gray-500">{Math.round(progress)}% complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-8">{currentQuestion.text}</h1>

          <div className="space-y-3 mb-8">
            {currentQuestion.type === 'yesno' ? (
              <>
                <button
                  onClick={() => handleAnswer('Yes')}
                  className="w-full bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-200 hover:border-emerald-400 text-gray-900 py-4 px-6 rounded-xl transition-all font-semibold text-lg"
                >
                  Yes
                </button>
                <button
                  onClick={() => handleAnswer('No')}
                  className="w-full bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-200 hover:border-emerald-400 text-gray-900 py-4 px-6 rounded-xl transition-all font-semibold text-lg"
                >
                  No
                </button>
              </>
            ) : (
              currentQuestion.options?.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className="w-full bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-200 hover:border-emerald-400 text-gray-900 py-4 px-6 rounded-xl transition-all font-semibold text-lg text-left"
                >
                  {option}
                </button>
              ))
            )}
          </div>

          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            {currentIndex > 0 ? 'Previous Question' : 'Back to Home'}
          </button>
        </div>
      </div>
    </div>
  );
}