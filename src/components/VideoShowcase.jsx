import { useState, useRef, useEffect } from 'react';
import { Play } from 'lucide-react';

// Import all videos from recent-events
const recentVideosRaw = import.meta.glob('../assets/recent-events/*.{mp4,MP4}', { eager: true, query: '?url', import: 'default' });

// Extract URLs and sort so hero video is first
const videoList = Object.keys(recentVideosRaw).map(key => ({
  path: key,
  url: recentVideosRaw[key],
  filename: key.split('/').pop().toLowerCase()
})).sort((a, b) => {
  if (a.filename.includes('hero')) return -1;
  if (b.filename.includes('hero')) return 1;
  return a.filename.localeCompare(b.filename);
});

export default function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState(videoList[0] || null);
  const videoRef = useRef(null);

  // When active video changes, reload the video element to ensure it plays the new source correctly
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      // Only auto-play if it is NOT the initial load to respect browser audio policies.
      // But since we are reacting to user clicks to change activeVideo, attempting to play is fine.
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => {
          // Autoplay was prevented by browser, which is normal for the first load. User just needs to hit play.
        });
      }
    }
  }, [activeVideo]);

  if (!activeVideo) return null;

  return (
    <section className="py-24 bg-white border-b border-sown-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Write-up */}
        <div className="mb-14 text-center md:text-left">
          <span className="text-sown-green font-bold tracking-wider uppercase text-sm mb-2 block">Latest Event Highlight</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-slate-900 leading-tight">
            SOWN Student Intellectual Development & Career Readiness Challenge
          </h2>
          <div className="prose prose-lg text-slate-600 max-w-4xl mx-auto md:mx-0 leading-relaxed space-y-6">
            <p>
              We are developing financially literate, digitally capable and career-ready young people who will become tomorrow's employees, entrepreneurs and customers. Many university students are academically capable but graduate without adequate career readiness, practical skills and exposure to the world of work. 
            </p>
            <p>
              We are creating a structured platform that uses intellectual competition, mentoring and practical learning to help students prepare for life beyond the classroom. The <strong className="text-slate-800">SOWN Future Leaders Quiz & Mentorship Challenge</strong> is designed to address this gap.
            </p>
            <p>
              The programme combines intellectual competition, mentoring, career development, digital and financial literacy to identify and develop promising undergraduate students. We just concluded a phenomenal session!
            </p>
          </div>
        </div>

        {/* Video Player & Playlist */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Stage */}
          <div className="lg:col-span-2 bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 aspect-video relative group flex items-center justify-center">
            <video 
              ref={videoRef}
              src={activeVideo.url} 
              controls 
              className="w-full h-full object-contain bg-black"
            />
          </div>

          {/* Playlist (Thumbnails) */}
          <div className="lg:col-span-1 bg-slate-50 rounded-3xl p-6 border border-slate-200 flex flex-col h-full lg:max-h-[500px]">
            <h3 className="font-bold text-xl mb-4 text-slate-800 flex items-center gap-2 pb-4 border-b border-slate-200">
              <Play className="w-5 h-5 text-sown-green" />
              Event Gallery
            </h3>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-slate-300">
              {videoList.map((vid, idx) => {
                const isActive = vid.url === activeVideo.url;
                return (
                  <div 
                    key={idx}
                    onClick={() => setActiveVideo(vid)}
                    className={`relative cursor-pointer rounded-xl overflow-hidden transition-all duration-300 border-2 ${isActive ? 'border-sown-green shadow-md scale-[1.02]' : 'border-transparent hover:border-slate-300 opacity-60 hover:opacity-100'}`}
                  >
                    {/* Fake thumbnail by using video tag but disabled pointer events */}
                    <div className="aspect-video bg-black relative pointer-events-none">
                      <video src={vid.url} className="w-full h-full object-cover" preload="metadata" />
                      {isActive && (
                        <div className="absolute inset-0 bg-sown-green/40 backdrop-blur-[1px] flex items-center justify-center">
                          <span className="bg-white text-sown-green px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest shadow-lg flex items-center gap-2">
                            <Play className="w-3 h-3 fill-current" /> Playing
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
