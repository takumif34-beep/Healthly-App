'use client';

import Link from 'next/link';
// Lucide-react cannot be resolved, so we'll use fallback SVG components for the icons.

function HeartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      {...props}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.5 13.57 12 21l-7.5-7.43A5.71 5.71 0 0 1 3 8.5 5.5 5.5 0 0 1 8.5 3c1.54 0 3.04.66 4.04 1.67A5.5 5.5 0 0 1 20.99 8.5c0 1.44-.58 2.82-1.49 3.94Z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function AlertCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      {...props}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" strokeWidth={2} />
      <line x1="12" y1="8" x2="12" y2="12" strokeWidth={2}/>
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

function ActivityIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      {...props}
      xmlns="http://www.w3.org/2000/svg"
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function BookOpenIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      {...props}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M2 7a2 2 0 0 1 2-2h7v14H4a2 2 0 0 1-2-2V7zm18-2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7V5h7z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg
              className="w-12 h-12 text-emerald-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 21C12 21 4 13.5 4 8.5C4 5.46 6.46 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.54 3 24 5.46 24 8.5C24 13.5 16 21 16 21H12Z" />
            </svg>
            <h1 className="text-5xl font-bold text-gray-900">HealthApp</h1>
          </div>
          <p className="text-xl text-gray-600">Natural wellness education & guidance</p>
        </header>

        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
          <div className="flex gap-4">
            <svg
              className="w-6 h-6 text-red-600 flex-shrink-0 mt-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <h2 className="text-lg font-bold text-red-900 mb-2">Important Medical Disclaimer</h2>
              <div className="text-sm text-red-800 space-y-2">
                <p><strong>This app is for educational purposes only.</strong> It does not provide medical advice, diagnosis, or treatment.</p>
                <p>• Not a substitute for professional medical advice<br/>
                • Always consult qualified healthcare providers<br/>
                • Call 911 or emergency services for urgent concerns<br/>
                • Supplement recommendations are general; follow product labels and consult your clinician</p>
                <p className="font-semibold mt-3">By using this app, you acknowledge this is educational content only.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link href="/intake/back" className="block">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-emerald-500">
              <svg
                className="w-10 h-10 text-emerald-600 mb-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="6" width="20" height="16" rx="4" />
                <path d="M16 2v4" />
                <path d="M8 2v4" />
                <path d="M12 12v4" />
                <path d="M10 16h4" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Back Pain Guide</h3>
              <p className="text-gray-600 text-sm">Answer questions to receive educational guidance for back discomfort</p>
            </div>
          </Link>

          <Link href="/checkin" className="block">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-emerald-500">
              <svg
                className="w-10 h-10 text-emerald-600 mb-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6 2h11a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Daily Check-in</h3>
              <p className="text-gray-600 text-sm">Track your wellness journey with daily self-assessments</p>
            </div>
          </Link>

          <div className="bg-white rounded-xl shadow-lg p-6 opacity-60">
            <svg
              className="w-10 h-10 text-gray-400 mb-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">More Topics</h3>
            <p className="text-gray-600 text-sm">Additional wellness areas coming soon</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-emerald-700">1</div>
              <div>
                <h3 className="font-semibold mb-1">Answer Questions</h3>
                <p className="text-sm">Complete a brief questionnaire about your wellness goals</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-emerald-700">2</div>
              <div>
                <h3 className="font-semibold mb-1">Review Educational Plan</h3>
                <p className="text-sm">Receive general wellness education based on your responses</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-emerald-700">3</div>
              <div>
                <h3 className="font-semibold mb-1">Track Progress</h3>
                <p className="text-sm">Use daily check-ins to monitor your wellness journey</p>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center mt-12 text-sm text-gray-500">
          <p>HealthApp © 2026 | Educational Resource Only</p>
        </footer>
      </div>
    </div>
  );
}