import React, { useState } from 'react';
import { ArrowLeft, UserPlus, QrCode, Smartphone, MapPin, Ticket, Check, ChevronRight, ScanLine } from 'lucide-react';

interface GuideViewProps {
  onBack: () => void;
  initialTab?: 'track' | 'enter' | 'share';
  hideTabs?: boolean;
  mode?: 'scroll' | 'paged';
}

type GuideTab = 'track' | 'enter' | 'share';

const GuideView: React.FC<GuideViewProps> = ({ onBack, initialTab = 'track', hideTabs = false, mode = 'scroll' }) => {
  const [activeTab, setActiveTab] = useState<GuideTab>(initialTab);
  const [page, setPage] = useState(1);

  // Reusable Mini Phone Frame for Illustrations
  const PhoneFrame = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <div className={`w-28 h-52 bg-white border-4 border-slate-800 rounded-[1.5rem] shadow-xl overflow-hidden relative flex flex-col ${className}`}>
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-3 bg-slate-800 rounded-b-lg z-20"></div>
        {/* Screen Content */}
        <div className="flex-1 bg-slate-50 relative overflow-hidden flex flex-col">
            {children}
        </div>
    </div>
  );

  // Hand Cursor Component
  const HandCursor = ({ className = "" }: { className?: string }) => (
    <div className={`absolute z-30 drop-shadow-lg ${className}`}>
        <div className="text-4xl">👆</div>
    </div>
  );

  const getTitle = () => {
      if (!hideTabs) return "User Guide";
      if (activeTab === 'track') return "Guide: Track";
      if (activeTab === 'enter') return "Guide: Enter Code";
      return "Guide: Share Code";
  };

  const guides: Record<GuideTab, { heading: string; subheading: string; steps: { title: string; body: string }[] }> = {
    track: {
      heading: 'How to use Track Map',
      subheading: 'Learn how to connect and track friends in a few steps.',
      steps: [
        {
          title: 'Connect with a friend',
          body: 'Create a connection by sharing your code or entering your friend’s code.'
        },
        {
          title: 'See locations on the map',
          body: 'Once connected, your friend’s live location appears on the map as a marker and in the connections list.'
        },
        {
          title: 'Tap an avatar for details',
          body: 'Tap a marker or avatar to view details, start navigation, and explore more options.'
        }
      ]
    },
    enter: {
      heading: 'How to enter a code',
      subheading: 'Follow these steps to connect with a friend using their code.',
      steps: [
        { title: 'Get the code', body: 'Ask your friend to share their invitation code with you.' },
        { title: 'Open Enter Code', body: 'On the Dashboard or Map, tap “Enter Code” to begin.' },
        { title: 'Paste and confirm', body: 'Enter the code, then tap “Connect” to confirm.' },
        { title: 'Connected', body: 'You’re connected. You can now track each other on the map.' }
      ]
    },
    share: {
      heading: 'How to share your code',
      subheading: 'Share your code so a friend can connect and start tracking.',
      steps: [
        { title: 'Open Share Code', body: 'On the Dashboard or Map, tap “Share Code” to begin.' },
        { title: 'Copy your code', body: 'A unique code will appear. Copy it or show the QR code.' },
        { title: 'Send to your friend', body: 'Share the code via message, email, or any app you like.' },
        { title: 'Connected', body: 'Once your friend confirms, you’ll see their location on your map.' }
      ]
    }
  };

  const guide = guides[activeTab];
  const totalSteps = guide.steps.length;

  const setGuideTab = (tab: GuideTab) => {
    setActiveTab(tab);
    setPage(1);
  };

  return (
    <div className="h-full flex flex-col relative bg-slate-50 font-sans">
      
      {/* Header */}
      <div className="bg-white px-5 pt-6 pb-4 flex items-center gap-3 shadow-sm z-20">
         <button 
          onClick={onBack}
          className="w-10 h-10 -ml-2 hover:bg-slate-50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-extrabold text-slate-900">{getTitle()}</h1>
      </div>

      {/* Tabs */}
      {!hideTabs && (
        <div className="bg-white px-6 pb-4 z-10 shadow-sm">
            <div className="bg-slate-100 p-1.5 rounded-2xl flex">
                <button 
                    onClick={() => setGuideTab('track')}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'track' ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-400'}`}
                >
                    Track
                </button>
                <button 
                    onClick={() => setGuideTab('enter')}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'enter' ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-400'}`}
                >
                    Enter Code
                </button>
                <button 
                    onClick={() => setGuideTab('share')}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === 'share' ? 'bg-white text-slate-800 shadow-sm' : 'bg-transparent text-slate-400'}`}
                >
                    Share Code
                </button>
            </div>
        </div>
      )}

      {mode === 'paged' ? (
        <>
          <div className="flex-1 overflow-y-auto px-6 py-6 pb-20 no-scrollbar">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 leading-tight mb-1">
                  {guide.heading}
                </h2>
                <p className="text-slate-500 font-medium text-sm">
                  {guide.subheading}
                </p>
              </div>
              <div className="text-[12px] font-extrabold text-slate-500">{page}/{totalSteps}</div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
              <div className="text-[14px] font-extrabold text-slate-900">{`Step ${page}`}</div>
              <div className="mt-2 text-[16px] font-extrabold text-slate-900">{guide.steps[page - 1]?.title}</div>
              <div className="mt-2 text-[13px] font-semibold text-slate-600 leading-relaxed">{guide.steps[page - 1]?.body}</div>

              <div className="mt-6 w-full h-[180px] rounded-3xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 font-bold">
                Image
              </div>

              <div className="mt-5 flex items-center justify-center gap-2">
                {Array.from({ length: totalSteps }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${i + 1 === page ? 'bg-blue-600' : 'bg-slate-300'}`}
                  ></div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  if (page === 1) onBack();
                  else setPage((p) => Math.max(1, p - 1));
                }}
                className="h-[46px] rounded-2xl bg-white border border-slate-300 text-slate-800 font-extrabold text-[13px] active:scale-[0.98] transition-transform"
              >
                {page === 1 ? 'Close' : 'Back'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (page >= totalSteps) onBack();
                  else setPage((p) => Math.min(totalSteps, p + 1));
                }}
                className="h-[46px] rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[13px] shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-transform"
              >
                {page >= totalSteps ? 'Done' : 'Next'}
              </button>
            </div>
          </div>
        </>
      ) : (
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-20 no-scrollbar">
          
          <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-slate-900 leading-tight mb-2">
                  {activeTab === 'track' ? 'How to track friends?' : 'How to share location?'}
              </h2>
              <p className="text-slate-500 font-medium text-sm">
                  {activeTab === 'track' 
                    ? 'Follow these steps to add a new device to your tracking list.' 
                    : 'Follow these steps to allow a friend to track your real-time location.'}
              </p>
          </div>

          {/* Steps List */}
          <div className="space-y-8 relative">
              {/* Vertical Line Connector */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200 -z-10"></div>

              {/* --- STEP 1 --- */}
              <div className="flex gap-6">
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center shrink-0 z-10 border-4 border-slate-50 shadow-sm">1</div>
                  <div className="flex-1">
                      <h3 className="font-bold text-slate-800 text-lg mb-1">
                          {activeTab === 'track' ? 'Tap "Invite Tracker"' : 'Tap "I Have Invite Code"'}
                      </h3>
                      <p className="text-sm text-slate-500 mb-4">
                          On the Dashboard or Map, select the button to start.
                      </p>
                      
                      {/* Visual 1 */}
                      <div className="bg-blue-50 rounded-3xl p-6 flex justify-center items-center relative overflow-hidden">
                          <PhoneFrame className="scale-100">
                               {/* Mock Dashboard */}
                               <div className="p-2 space-y-1 pt-4">
                                   <div className="h-2 w-1/2 bg-slate-200 rounded"></div>
                                   <div className="grid grid-cols-2 gap-1 mt-2">
                                       <div className="bg-blue-100 h-10 rounded-lg"></div>
                                       <div className="bg-blue-100 h-10 rounded-lg"></div>
                                       {/* Target Button */}
                                       <div className={`h-10 rounded-lg flex items-center justify-center relative ${activeTab === 'track' ? 'bg-teal-100' : 'bg-cyan-100'}`}>
                                            {activeTab === 'track' ? <UserPlus size={12} className="text-teal-600"/> : <Ticket size={12} className="text-cyan-600"/>}
                                       </div>
                                       <div className="bg-indigo-100 h-10 rounded-lg"></div>
                                   </div>
                               </div>
                               <HandCursor className="top-20 right-6" />
                          </PhoneFrame>
                      </div>
                  </div>
              </div>

              {/* --- STEP 2 --- */}
              <div className="flex gap-6">
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center shrink-0 z-10 border-4 border-slate-50 shadow-sm">2</div>
                  <div className="flex-1">
                      <h3 className="font-bold text-slate-800 text-lg mb-1">
                           {activeTab === 'track' ? 'Get the Invite Code' : 'Ask for the Code'}
                      </h3>
                      <p className="text-sm text-slate-500 mb-4">
                          {activeTab === 'track' 
                            ? 'A unique code will appear. Share this code with your friend.' 
                            : 'Ask your friend to send you their Invitation Code from their app.'}
                      </p>

                      {/* Visual 2 */}
                      <div className="bg-blue-50 rounded-3xl p-6 flex justify-center items-center relative overflow-hidden">
                          <PhoneFrame>
                              <div className="flex-1 flex flex-col items-center justify-center p-2 bg-white">
                                  {activeTab === 'track' ? (
                                      <>
                                        <div className="w-16 h-16 bg-slate-100 rounded-lg mb-2 flex items-center justify-center">
                                            <QrCode size={32} className="text-blue-600"/>
                                        </div>
                                        <div className="bg-slate-100 px-3 py-1 rounded text-xs font-mono font-bold">TRK92X</div>
                                        <div className="mt-2 text-[8px] text-center text-slate-400">Share this code</div>
                                      </>
                                  ) : (
                                      <>
                                         <div className="flex items-center gap-2 mb-2">
                                             <div className="w-6 h-6 rounded-full bg-blue-200"></div>
                                             <div className="bg-slate-100 p-2 rounded-xl rounded-tl-none text-[8px] max-w-[80px]">
                                                 Hey, here is my code: <span className="font-bold text-blue-600">TRK92X</span>
                                             </div>
                                         </div>
                                      </>
                                  )}
                              </div>
                          </PhoneFrame>
                      </div>
                  </div>
              </div>

              {/* --- STEP 3 --- */}
              <div className="flex gap-6">
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center shrink-0 z-10 border-4 border-slate-50 shadow-sm">3</div>
                  <div className="flex-1">
                      <h3 className="font-bold text-slate-800 text-lg mb-1">
                          {activeTab === 'track' ? 'Friend Enters Code' : 'Enter Code & Confirm'}
                      </h3>
                      <p className="text-sm text-slate-500 mb-4">
                          {activeTab === 'track'
                            ? 'Your friend enters your code in "I Have Invite Code" section.'
                            : 'Enter the code you received into the input box and tap Confirm.'}
                      </p>

                      {/* Visual 3 */}
                      <div className="bg-orange-50 rounded-3xl p-6 flex justify-center items-center gap-2 relative overflow-hidden">
                          {activeTab === 'track' && (
                             /* Friend's Phone entering code */
                             <PhoneFrame className="border-slate-400 scale-90 opacity-60 absolute -left-4 top-10">
                                 <div className="p-4 flex items-center justify-center h-full bg-slate-200">
                                     <div className="text-[8px] font-bold">Friend's Device</div>
                                 </div>
                             </PhoneFrame>
                          )}
                          
                          <PhoneFrame className="z-10 shadow-2xl">
                              <div className="p-3 pt-8 flex flex-col items-center">
                                  <div className="w-full h-8 border-2 border-blue-500 rounded-lg mb-2 flex items-center justify-center bg-blue-50">
                                      <span className="font-bold text-xs tracking-widest text-blue-700">TRK92X</span>
                                  </div>
                                  <div className="w-full h-6 bg-slate-800 rounded-lg flex items-center justify-center">
                                      <span className="text-[8px] text-white font-bold">Confirm</span>
                                  </div>
                              </div>
                              <HandCursor className="bottom-12 right-6" />
                          </PhoneFrame>
                      </div>
                  </div>
              </div>

              {/* --- STEP 4 --- */}
              <div className="flex gap-6">
                  <div className="w-8 h-8 rounded-full bg-green-500 text-white font-bold flex items-center justify-center shrink-0 z-10 border-4 border-slate-50 shadow-sm">
                      <Check size={16} strokeWidth={4} />
                  </div>
                  <div className="flex-1">
                      <h3 className="font-bold text-slate-800 text-lg mb-1">Connected!</h3>
                      <p className="text-sm text-slate-500 mb-4">
                          {activeTab === 'track'
                           ? 'Once they confirm, you will see their location on your map instantly.'
                           : 'You are now sharing your location. You can manage this in "Manage Tracker".'}
                      </p>

                      {/* Visual 4 */}
                      <div className="bg-green-50 rounded-3xl p-6 flex justify-center items-center relative overflow-hidden">
                          <PhoneFrame>
                              <div className="w-full h-full bg-green-100 relative">
                                  {/* Map Pattern */}
                                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4ade80 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                      <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white shadow-lg flex items-center justify-center">
                                          <div className="w-2 h-2 bg-white rounded-full"></div>
                                      </div>
                                      <div className="w-8 h-8 bg-blue-500 rounded-full animate-ping opacity-20 absolute top-0"></div>
                                  </div>
                                  {/* Bottom Sheet */}
                                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-white rounded-t-xl p-2">
                                      <div className="h-2 w-1/2 bg-slate-100 rounded mb-1"></div>
                                      <div className="h-2 w-1/3 bg-slate-100 rounded"></div>
                                  </div>
                              </div>
                          </PhoneFrame>
                      </div>
                  </div>
              </div>

          </div>

          <div className="mt-8 text-center bg-slate-100 p-4 rounded-2xl">
              <p className="text-xs text-slate-500 mb-2">Still having trouble?</p>
              <button className="text-blue-600 text-sm font-bold flex items-center justify-center gap-1 hover:underline">
                  Contact Support <ChevronRight size={14} />
              </button>
          </div>

      </div>
      )}
    </div>
  );
};

export default GuideView;
