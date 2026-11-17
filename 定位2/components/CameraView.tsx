
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { X, Zap, RotateCcw, Download, MapPin, SwitchCamera, AlertCircle, ArrowLeft, Camera, ChevronRight, Images, Share2, Trash2, LayoutTemplate, Check } from 'lucide-react';

interface CameraViewProps {
  onClose: () => void;
}

interface SavedPhoto {
  src: string;
  location: string;
  time: string;
}

type WatermarkId = 'location' | 'bright-time' | 'compact-date' | 'timestamp' | 'classic' | 'illustrated-card' | 'illustrated-pin' | 'illustrated-stamp';

const WATERMARK_OPTIONS: { id: WatermarkId; title: string; description: string }[] = [
  { id: 'location', title: 'Time & location', description: '21:03  |  2026-10-10  ·  Central Park, NY' },
  { id: 'bright-time', title: 'Bright time', description: '2026-10-10  ·  21:04:02  ·  Central Park, NY' },
  { id: 'compact-date', title: 'Compact date', description: '2026/10  ·  21:04  ·  Saturday' },
  { id: 'timestamp', title: 'Full timestamp', description: 'Central Park, NY  ·  2026-10-10 21:04:25' },
  { id: 'classic', title: 'Classic stacked', description: 'Saturday  ·  2026-10-10  ·  21:04:49' },
  { id: 'illustrated-card', title: 'Illustrated card', description: 'IMG  ·  21:04  ·  Central Park, NY' },
  { id: 'illustrated-pin', title: 'Illustrated pin', description: 'IMG  ·  2026-10-10  ·  Location' },
  { id: 'illustrated-stamp', title: 'Illustrated stamp', description: 'IMG  ·  CyanLocate  ·  21:04' },
];

const CameraView: React.FC<CameraViewProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  // States
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isFlashOn, setIsFlashOn] = useState(false);
  const [locationName, setLocationName] = useState("Central Park, NY"); 
  const [error, setError] = useState<string | null>(null);
  
  // Permission Logic States
  const [retryCount, setRetryCount] = useState(0);
  const [showSystemSettings, setShowSystemSettings] = useState(false);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [hasCheckedPermission, setHasCheckedPermission] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<SavedPhoto | null>(null);
  const [showWatermarkPicker, setShowWatermarkPicker] = useState(false);
  const [watermarkId, setWatermarkId] = useState<WatermarkId>('location');
  const [savedPhotos, setSavedPhotos] = useState<SavedPhoto[]>([
    {
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      location: 'Central Park, NY',
      time: '20:31',
    },
  ]);

  const startCamera = useCallback(async () => {
    setError(null);
    try {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }

        let stream: MediaStream;

        // Attempt 1: Ideal constraints (Rear camera, HD)
        try {
            stream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    facingMode: 'environment',
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                },
                audio: false
            });
        } catch (e) {
             // Attempt 2: Basic constraints (Any camera fallback for desktops/simulators)
             console.log("Ideal camera constraints failed, trying basic video", e);
             stream = await navigator.mediaDevices.getUserMedia({ 
                video: true,
                audio: false
            });
        }
        
        streamRef.current = stream;
        
        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            // Ensure video plays even if autoPlay fails
            try {
                await videoRef.current.play();
            } catch (playErr) {
                console.log("Video play failed:", playErr);
            }
        }
    } catch (err: any) {
        console.warn("Camera access denied or device not found", err);
        
        // Critical Fix: Only block UI with Error Screen if explicit permission denial.
        // For 'NotFoundError' (no camera on device) or 'NotReadableError', we let the UI render (black screen).
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            setError("Camera access is not available. Please check your browser permissions.");
        } else {
            // For dev/simulator environments without camera, or other glitches, 
            // we don't set 'error', allowing the main camera UI to show (black screen).
            console.log("Non-permission error, skipping blocking error state to show UI.");
        }
    }
  }, []);

  // Initial Permission Check Effect
  useEffect(() => {
    let isMounted = true;

    const checkPermission = async () => {
        if (capturedImage || showSystemSettings || showGallery) return;
        
        // If we haven't checked initial permission yet
        if (!hasCheckedPermission) {
            try {
                // Try to query permission status
                // @ts-ignore - navigator.permissions might not be fully typed in all environments
                const result = await navigator.permissions.query({ name: 'camera' });
                if (result.state === 'granted') {
                    if (isMounted) startCamera();
                } else {
                    // If prompt or denied, show mock system dialog first
                    if (isMounted) setShowPermissionDialog(true);
                }
            } catch (e) {
                // Fallback for browsers not supporting query
                if (isMounted) setShowPermissionDialog(true);
            }
            if (isMounted) setHasCheckedPermission(true);
        }
    };

    checkPermission();

    return () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
    };
  }, [capturedImage, showSystemSettings, showGallery, hasCheckedPermission, startCamera]);

  // Handle Mock Dialog Actions
  const handleDialogAllow = () => {
      // Hide the mock dialog
      setShowPermissionDialog(false);
      // Immediately try to start the camera (this will trigger the native browser prompt)
      startCamera();
  };

  const handleDialogDeny = () => {
      setShowPermissionDialog(false);
      setError("Camera access is not available. Please check your browser permissions or try another device.");
  };

  const handleRetry = () => {
      if (retryCount >= 2) {
          // Redirect to "System Settings" simulation
          setShowSystemSettings(true);
      } else {
          setRetryCount(prev => prev + 1);
          startCamera();
      }
  };

  const handleSettingsBack = () => {
      setShowSystemSettings(false);
      // Upon returning from settings, try starting camera immediately
      startCamera(); 
  };

  const takePhoto = () => {
      if (videoRef.current) {
          const video = videoRef.current;
          // Check if video has actual data (width > 0)
          if (video.readyState === 0 || video.videoWidth === 0) {
              // Mock photo for dev environment where camera fails
              const canvas = document.createElement('canvas');
              canvas.width = 1080;
              canvas.height = 1920;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                   ctx.fillStyle = '#000000';
                   ctx.fillRect(0, 0, canvas.width, canvas.height);
                   ctx.fillStyle = '#333333';
                   ctx.font = '50px Inter';
                   ctx.fillText("Camera Preview Unavailable", 200, 900);
                   drawOverlay(ctx, canvas.width, canvas.height);
                   setCapturedImage(canvas.toDataURL('image/png'));
              }
              return;
          }

          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d');
          if (ctx) {
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              drawOverlay(ctx, canvas.width, canvas.height);
              setCapturedImage(canvas.toDataURL('image/png'));
          }
      }
  };

  const drawOverlay = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      // Draw Watermark
      const gradientHeight = height * 0.25;
      const gradient = ctx.createLinearGradient(0, height - gradientHeight, 0, height);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(0.6, 'rgba(76, 29, 149, 0.7)');
      gradient.addColorStop(1, 'rgba(76, 29, 149, 0.9)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, height - gradientHeight, width, gradientHeight);

      const padding = width * 0.05;
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const secondsTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const date = now.toISOString().slice(0, 10);
      const shortDate = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
      const weekday = now.toLocaleDateString([], { weekday: 'long' });
      const font = 'Inter, Arial, sans-serif';

      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 4;

      const drawLocation = (x: number, y: number, size: number, color = '#ffffff') => {
          ctx.font = `500 ${size}px ${font}`;
          ctx.fillStyle = color;
          ctx.fillText(locationName, x, y);
      };

      if (watermarkId === 'location') {
          const x = padding;
          const y = height - padding * 1.85;
          ctx.font = `bold ${width * 0.105}px ${font}`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(time, x, y);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(x + width * 0.31, y - width * 0.16, Math.max(2, width * 0.008), width * 0.16);
          ctx.font = `bold ${width * 0.034}px ${font}`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(date, x + width * 0.35, y - width * 0.065);
          ctx.font = `500 ${width * 0.032}px ${font}`;
          ctx.fillText(weekday, x + width * 0.35, y - width * 0.01);
          drawLocation(x, y + width * 0.095, width * 0.036);
      } else if (watermarkId === 'bright-time') {
          const x = width - padding;
          ctx.textAlign = 'right';
          ctx.font = `bold ${width * 0.09}px ${font}`;
          ctx.fillStyle = '#a3e635';
          ctx.fillText(secondsTime, x, height - padding * 2.1);
          ctx.font = `500 ${width * 0.033}px ${font}`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(`${weekday}  ${date}`, x, height - padding * 2.1 - width * 0.085);
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = Math.max(2, width * 0.008);
          ctx.beginPath();
          ctx.moveTo(width * 0.12, height - padding * 1.96);
          ctx.lineTo(x, height - padding * 1.96);
          ctx.stroke();
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(width * 0.12, height - padding * 1.96, width * 0.012, 0, Math.PI * 2);
          ctx.fill();
          drawLocation(width * 0.18, height - padding * 1.66, width * 0.036);
          ctx.textAlign = 'left';
      } else if (watermarkId === 'compact-date') {
          const x = padding;
          const y = height - padding * 1.8;
          ctx.font = `500 ${width * 0.03}px ${font}`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(String(now.getFullYear()), x, y - width * 0.01);
          ctx.font = `bold ${width * 0.115}px ${font}`;
          ctx.fillText(shortDate, x + width * 0.07, y);
          ctx.font = `bold ${width * 0.035}px ${font}`;
          ctx.fillText(time, x + width * 0.39, y - width * 0.045);
          ctx.font = `500 ${width * 0.032}px ${font}`;
          ctx.fillText(weekday, x + width * 0.39, y + width * 0.005);
      } else if (watermarkId === 'timestamp') {
          const x = padding;
          const y = height - padding * 2.25;
          drawLocation(x, y, width * 0.042);
          ctx.font = `500 ${width * 0.038}px ${font}`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(`${date} ${secondsTime}`, x, y + width * 0.075);
      } else if (watermarkId === 'classic') {
          const x = padding;
          const y = height - padding * 2.45;
          ctx.font = `bold ${width * 0.042}px ${font}`;
          ctx.fillStyle = '#ffffff';
          ctx.fillText(weekday, x, y);
          ctx.font = `italic 500 ${width * 0.038}px ${font}`;
          ctx.fillText(date, x, y + width * 0.075);
          ctx.fillText(secondsTime, x, y + width * 0.15);
          drawLocation(x, height - padding * 1.25, width * 0.036);
      } else if (watermarkId === 'illustrated-card') {
          const x = padding;
          const y = height - padding * 2.05;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
          ctx.fillRect(x, y - width * 0.03, width * 0.84, width * 0.18);
          ctx.fillStyle = '#67e8f9';
          ctx.fillRect(x + width * 0.025, y + width * 0.01, width * 0.12, width * 0.10);
          ctx.fillStyle = '#0f172a';
          ctx.font = `bold ${width * 0.028}px ${font}`;
          ctx.fillText('IMG', x + width * 0.047, y + width * 0.075);
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${width * 0.052}px ${font}`;
          ctx.fillText(time, x + width * 0.19, y + width * 0.045);
          ctx.font = `500 ${width * 0.032}px ${font}`;
          ctx.fillText(locationName, x + width * 0.19, y + width * 0.10);
      } else if (watermarkId === 'illustrated-pin') {
          const x = padding;
          const y = height - padding * 1.85;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
          ctx.fillRect(x, y - width * 0.12, width * 0.70, width * 0.15);
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(x + width * 0.06, y - width * 0.045, width * 0.035, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.font = `bold ${width * 0.022}px ${font}`;
          ctx.fillText('IMG', x + width * 0.04, y - width * 0.038);
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${width * 0.042}px ${font}`;
          ctx.fillText(`${date}  ${time}`, x + width * 0.13, y - width * 0.055);
          ctx.font = `500 ${width * 0.032}px ${font}`;
          ctx.fillText(locationName, x + width * 0.13, y + width * 0.005);
      } else {
          const x = padding;
          const y = height - padding * 1.85;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
          ctx.fillRect(x, y - width * 0.14, width * 0.52, width * 0.18);
          ctx.fillStyle = '#ffffff';
          ctx.font = `bold ${width * 0.026}px ${font}`;
          ctx.fillText('IMG', x + width * 0.035, y - width * 0.045);
          ctx.font = `bold ${width * 0.038}px ${font}`;
          ctx.fillText('CyanLocate', x + width * 0.14, y - width * 0.045);
          ctx.font = `500 ${width * 0.03}px ${font}`;
          ctx.fillText(`${locationName}  ·  ${time}`, x + width * 0.035, y + width * 0.02);
      }
      ctx.textAlign = 'left';
      ctx.shadowBlur = 0;
  };

  const savePhoto = () => {
      if (capturedImage) {
          setSavedPhotos(prev => [
            {
              src: capturedImage,
              location: locationName,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
            ...prev,
          ]);
          const link = document.createElement('a');
          link.href = capturedImage;
          link.download = `cyanlocate_${Date.now()}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
      }
  };

  const savePhotoToDevice = (photo: SavedPhoto) => {
      const link = document.createElement('a');
      link.href = photo.src;
      link.download = `cyanlocate_${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const sharePhoto = async (photo: SavedPhoto) => {
      const shareNavigator = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
      if (shareNavigator.share) {
          try {
              await shareNavigator.share({ title: 'CyanLocate photo', text: `${photo.location} · ${photo.time}` });
          } catch {
              // The user may dismiss the native share sheet; keep the page unchanged.
          }
      }
  };

  const deletePhoto = (photo: SavedPhoto) => {
      setSavedPhotos(prev => prev.filter(item => item !== photo));
      setSelectedPhoto(null);
  };

  const liveNow = new Date();
  const liveTime = liveNow.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const liveSeconds = liveNow.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const liveDate = liveNow.toISOString().slice(0, 10);
  const liveShortDate = `${String(liveNow.getMonth() + 1).padStart(2, '0')}/${String(liveNow.getDate()).padStart(2, '0')}`;
  const liveWeekday = liveNow.toLocaleDateString([], { weekday: 'long' });

  if (showWatermarkPicker) {
      return (
          <div className="h-full bg-slate-50 flex flex-col font-sans animate-in slide-in-from-right duration-300">
              <header className="px-4 pt-5 pb-4 flex items-center gap-3 bg-white border-b border-slate-100 shrink-0">
                  <button
                    onClick={() => setShowWatermarkPicker(false)}
                    aria-label="Back to camera"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                      <ArrowLeft size={22} />
                  </button>
                  <h1 className="flex-1 text-center text-[18px] font-extrabold tracking-tight text-slate-900">Watermark</h1>
                  <div className="w-10" aria-hidden="true"></div>
              </header>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {WATERMARK_OPTIONS.map(option => {
                      const isSelected = option.id === watermarkId;
                      return (
                          <button
                            key={option.id}
                            onClick={() => {
                              setWatermarkId(option.id);
                              setShowWatermarkPicker(false);
                            }}
                            aria-pressed={isSelected}
                            className={`w-full text-left rounded-2xl p-3 border transition-all ${isSelected ? 'border-blue-500 bg-blue-50 shadow-[0_4px_14px_rgba(59,130,246,0.12)]' : 'border-slate-200 bg-white hover:border-blue-200'}`}
                          >
                              <div className="relative h-16 rounded-xl overflow-hidden bg-black px-3 py-2 text-white">
                                  {option.id === 'location' && (
                                    <div className="flex items-center gap-2 h-full">
                                      <span className="text-[22px] font-bold leading-none">21:03</span>
                                      <span className="h-8 w-px bg-yellow-300"></span>
                                      <span className="text-[8px] leading-tight font-bold">2026-10-10<br />Saturday</span>
                                    </div>
                                  )}
                                  {option.id === 'bright-time' && (
                                    <div className="h-full flex flex-col items-end justify-center">
                                      <span className="text-[8px]">Saturday · 2026-10-10</span>
                                      <span className="text-[20px] leading-none font-black text-lime-400">21:04:02</span>
                                      <span className="w-full border-b-2 border-yellow-300 mt-1"></span>
                                    </div>
                                  )}
                                  {option.id === 'compact-date' && (
                                    <div className="h-full flex items-center gap-2">
                                      <span className="text-[7px] [writing-mode:vertical-rl]">2026</span>
                                      <span className="text-[24px] leading-none font-black">10/10</span>
                                      <span className="text-[8px] leading-tight">21:04<br />Saturday</span>
                                    </div>
                                  )}
                                  {option.id === 'timestamp' && (
                                    <div className="h-full flex flex-col justify-center text-[9px] leading-tight font-medium">
                                      <span>Central Park, NY</span>
                                      <span className="mt-1">2026-10-10 21:04:25</span>
                                    </div>
                                  )}
                                  {option.id === 'classic' && (
                                    <div className="h-full flex flex-col justify-center text-[9px] leading-tight">
                                      <span className="font-bold">Saturday</span>
                                      <span className="italic mt-1">2026-10-10</span>
                                      <span className="italic mt-1">21:04:49</span>
                                    </div>
                                  )}
                                  {option.id === 'illustrated-card' && (
                                    <div className="h-full flex items-center gap-2">
                                      <span className="w-8 h-8 bg-cyan-300 text-slate-900 text-[8px] font-black flex items-center justify-center">IMG</span>
                                      <span className="text-[16px] font-black">21:04</span>
                                      <span className="text-[8px] leading-tight">Central Park,<br />NY</span>
                                    </div>
                                  )}
                                  {option.id === 'illustrated-pin' && (
                                    <div className="h-full flex items-center gap-2">
                                      <span className="w-7 h-7 rounded-full bg-yellow-300 text-slate-900 text-[8px] font-black flex items-center justify-center">IMG</span>
                                      <span className="text-[8px] leading-tight">2026-10-10 · 21:04<br />Central Park, NY</span>
                                    </div>
                                  )}
                                  {option.id === 'illustrated-stamp' && (
                                    <div className="h-full flex items-center gap-2">
                                      <span className="w-8 h-8 rounded-lg border border-white/70 text-[8px] font-black flex items-center justify-center">IMG</span>
                                      <span className="text-[9px] leading-tight font-bold">CyanLocate<br /><span className="font-normal">Central Park · 21:04</span></span>
                                    </div>
                                  )}
                                  {isSelected && (
                                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center">
                                          <Check size={15} strokeWidth={3} />
                                      </span>
                                  )}
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                  <span className="text-sm font-bold text-slate-800">{option.title}</span>
                                  <span className="text-[10px] font-semibold text-slate-400">{isSelected ? 'Selected' : 'Tap to select'}</span>
                              </div>
                          </button>
                      );
                  })}
              </div>
          </div>
      );
  }

  if (selectedPhoto) {
      return (
          <div className="h-full bg-black flex flex-col font-sans animate-in fade-in duration-200">
              <header className="px-4 pt-5 pb-4 flex items-center justify-between text-white shrink-0">
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    aria-label="Back to photo gallery"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"
                  >
                      <ArrowLeft size={22} />
                  </button>
                  <span className="text-sm font-bold">Photo details</span>
                  <button
                    onClick={() => deletePhoto(selectedPhoto)}
                    aria-label="Delete photo"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-red-500/15 text-red-300 hover:bg-red-500/25 transition-colors"
                  >
                      <Trash2 size={20} />
                  </button>
              </header>

              <div className="flex-1 flex flex-col justify-center min-h-0">
                  <img src={selectedPhoto.src} alt={`Captured at ${selectedPhoto.location}`} className="w-full max-h-[62%] object-contain" />
                  <div className="px-6 pt-5 text-white">
                      <div className="flex items-center gap-2 text-base font-bold">
                          <MapPin size={18} className="text-cyan-300" />
                          <span>{selectedPhoto.location}</span>
                      </div>
                      <p className="text-sm text-white/55 mt-1">Captured at {selectedPhoto.time}</p>
                  </div>
              </div>

              <div className="p-5 grid grid-cols-2 gap-3 shrink-0">
                  <button onClick={() => sharePhoto(selectedPhoto)} className="h-12 rounded-2xl bg-white/10 text-white font-bold flex items-center justify-center gap-2 hover:bg-white/15 transition-colors">
                      <Share2 size={18} /> Share
                  </button>
                  <button onClick={() => savePhotoToDevice(selectedPhoto)} className="h-12 rounded-2xl bg-cyan-500 text-white font-bold flex items-center justify-center gap-2 hover:bg-cyan-400 transition-colors">
                      <Download size={18} /> Save to phone
                  </button>
              </div>
          </div>
      );
  }

  if (showGallery) {
      return (
          <div className="h-full bg-slate-50 flex flex-col font-sans animate-in slide-in-from-right duration-300">
              <header className="px-4 pt-5 pb-4 flex items-center gap-3 bg-white border-b border-slate-100 shrink-0">
                  <button
                    onClick={() => setShowGallery(false)}
                    aria-label="Back to camera"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                      <ArrowLeft size={22} />
                  </button>
                  <div>
                      <h1 className="text-[18px] font-extrabold tracking-tight text-slate-900">Photo Gallery</h1>
                  </div>
              </header>

              <div className="flex-1 overflow-y-auto p-4">
                  {savedPhotos.length > 0 ? (
                      <div className="grid grid-cols-2 gap-3">
                          {savedPhotos.map((photo, index) => (
                              <article key={`${photo.time}-${index}`} className="overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm">
                                  <button
                                    onClick={() => setSelectedPhoto(photo)}
                                    aria-label={`Open photo from ${photo.location}`}
                                    className="block w-full aspect-[4/5] bg-slate-100 overflow-hidden"
                                  >
                                      <img src={photo.src} alt={`Captured at ${photo.location}`} className="w-full h-full object-cover" />
                                  </button>
                                  <div className="p-3">
                                      <div className="flex items-center gap-1.5 text-slate-800 text-[11px] font-bold truncate">
                                          <MapPin size={13} className="text-cyan-500 shrink-0" />
                                          <span className="truncate">{photo.location}</span>
                                      </div>
                                      <p className="text-[10px] text-slate-400 mt-1">{photo.time}</p>
                                  </div>
                              </article>
                          ))}
                      </div>
                  ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center px-8">
                          <div className="w-16 h-16 rounded-2xl bg-cyan-50 text-cyan-500 flex items-center justify-center mb-4">
                              <Images size={30} />
                          </div>
                          <h2 className="text-base font-bold text-slate-800">No photos yet</h2>
                          <p className="text-xs text-slate-500 mt-2">Photos you take in the app will appear here.</p>
                      </div>
                  )}
              </div>
          </div>
      );
  }

  // --- RENDER: MOCK SYSTEM SETTINGS ---
  if (showSystemSettings) {
      return (
          <div className="h-full bg-[#f2f2f2] relative flex flex-col font-sans animate-in slide-in-from-right duration-300">
              {/* System Header */}
              <div className="bg-white px-4 py-3 flex items-center gap-4 shadow-sm z-10">
                  <button onClick={handleSettingsBack} className="text-slate-600">
                      <ArrowLeft size={24} />
                  </button>
                  <h1 className="text-lg font-medium text-slate-800">App Info</h1>
              </div>

              <div className="flex flex-col items-center py-8 bg-white mb-4 border-b border-slate-200">
                  <div className="w-20 h-20 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-md mb-4">
                      <MapPin size={40} className="text-white fill-white" />
                  </div>
                  <h2 className="text-xl font-medium text-slate-900">Phone Tracker</h2>
                  <p className="text-xs text-slate-500 mt-1">Version 1.0.2</p>
              </div>

              <div className="flex-1 px-4">
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
                      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                          <span className="text-slate-900 font-medium">Notifications</span>
                          <span className="text-slate-500 text-sm">Allowed</span>
                      </div>
                      <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                          <span className="text-slate-900 font-medium">Permissions</span>
                          <div className="flex items-center gap-2">
                              <span className="text-slate-500 text-sm">Camera denied</span>
                              <ChevronRight size={16} className="text-slate-400" />
                          </div>
                      </div>
                      <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-slate-900 font-medium">Storage & Cache</span>
                          <ChevronRight size={16} className="text-slate-400" />
                      </div>
                  </div>

                  <p className="text-center text-xs text-slate-400 mt-6 px-8">
                      Tap on <b>Permissions</b> and allow <b>Camera</b> access to use this feature.
                  </p>
              </div>
          </div>
      );
  }

  // --- RENDER: ERROR STATE ---
  if (error && !showPermissionDialog) {
      return (
          <div className="h-full bg-black relative flex flex-col items-center justify-center p-8 text-center font-sans">
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-300">
                  <Camera size={40} className="text-red-500" />
              </div>
              <h2 className="text-white text-xl font-bold mb-3">Camera Access Needed</h2>
              <p className="text-white/60 text-sm mb-10 leading-relaxed font-medium">
                  {error}
              </p>
              <div className="flex flex-col gap-3 w-full max-w-xs">
                  <button 
                    onClick={handleRetry} 
                    className="w-full py-4 bg-white text-slate-900 font-bold rounded-[77px] active:scale-[0.98] transition-transform"
                  >
                      {retryCount >= 2 ? "Go to Settings" : "Retry Access"}
                  </button>
                  <button 
                    onClick={onClose} 
                    className="w-full py-4 bg-white/10 text-white font-bold rounded-[77px] active:scale-[0.98] transition-transform hover:bg-white/20"
                  >
                      Cancel
                  </button>
              </div>
          </div>
      );
  }

  // --- RENDER: CAMERA FEED ---
  return (
    <div className="h-full bg-black relative flex flex-col font-sans overflow-hidden">
        
        {/* MOCK SYSTEM PERMISSION DIALOG */}
        {showPermissionDialog && (
            <div className="absolute inset-0 z-[60] flex items-center justify-center p-8">
                <div className="absolute inset-0 bg-black/60 animate-in fade-in duration-200"></div>
                <div className="bg-[#f0f0f0] w-full max-w-[320px] rounded-[1.75rem] shadow-lg relative z-10 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col items-center pt-8 pb-0">
                    <div className="mb-4 text-blue-500">
                        <Camera size={24} fill="currentColor" />
                    </div>
                    <h2 className="text-lg font-medium text-slate-900 text-center px-6 leading-snug mb-2">
                        Allow <span className="font-bold">CyanLocate</span> to take pictures and record video?
                    </h2>
                    <div className="w-full mt-6 flex flex-col">
                        <button 
                            onClick={handleDialogAllow} 
                            className="w-full py-4 border-t border-slate-300/60 font-bold text-blue-500 text-base active:bg-slate-200 transition-colors"
                        >
                            While using the app
                        </button>
                        <button 
                            onClick={handleDialogAllow} 
                            className="w-full py-4 border-t border-slate-300/60 font-bold text-blue-500 text-base active:bg-slate-200 transition-colors"
                        >
                            Only this time
                        </button>
                        <button 
                            onClick={handleDialogDeny} 
                            className="w-full py-4 border-t border-slate-300/60 font-bold text-slate-800 text-base active:bg-slate-200 transition-colors"
                        >
                            Don't allow
                        </button>
                    </div>
                </div>
            </div>
        )}

        {capturedImage ? (
            <div className="absolute inset-0 flex flex-col z-20 bg-black animate-in fade-in duration-300">
                <img src={capturedImage} alt="Captured" className="flex-1 object-contain w-full h-full bg-black" />
                <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-between items-center bg-gradient-to-t from-black/80 to-transparent pt-24">
                    <button onClick={() => setCapturedImage(null)} className="flex flex-col items-center gap-2 text-white/80 hover:text-white transition-colors group">
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white/20">
                            <RotateCcw size={24} />
                        </div>
                        <span className="text-xs font-medium">Retake</span>
                    </button>
                    <button onClick={savePhoto} className="flex flex-col items-center gap-2 transform -translate-y-4">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center active:scale-95 transition-transform">
                            <Download size={32} className="text-white" />
                        </div>
                        <span className="text-sm font-bold text-white">Save</span>
                    </button>
                    <div className="w-12"></div>
                </div>
                <div className="absolute top-0 left-0 p-6 z-30">
                     <button onClick={() => setCapturedImage(null)} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/30 transition-colors">
                        <X size={24} />
                     </button>
                </div>
            </div>
        ) : (
            <>
                <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 z-0 pointer-events-none">
                     <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
                </div>
                <div className="relative z-10 p-6 pt-8 flex justify-between items-start">
                    <button onClick={onClose} className="text-white p-2.5 bg-black/20 backdrop-blur-md rounded-full hover:bg-black/40 transition-colors active:scale-95">
                        <X size={24} />
                    </button>
                    <div className="flex gap-4">
                        <button onClick={() => setIsFlashOn(!isFlashOn)} className={`p-2.5 backdrop-blur-md rounded-full transition-colors active:scale-95 ${isFlashOn ? 'bg-yellow-400/80 text-black' : 'bg-black/20 text-white'}`}>
                            <Zap size={24} className={isFlashOn ? 'fill-black' : ''} />
                        </button>
                    </div>
                </div>
                <div className="absolute bottom-36 left-6 right-6 z-10 pointer-events-none text-white drop-shadow-md">
                    {watermarkId === 'location' && (
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[30px] leading-none font-black">{liveTime}</span>
                          <span className="h-8 w-0.5 bg-yellow-300"></span>
                          <span className="text-[10px] leading-tight font-bold">{liveDate}<br />{liveWeekday}</span>
                        </div>
                        <div className="text-[11px] font-medium mt-2">{locationName}</div>
                      </div>
                    )}
                    {watermarkId === 'bright-time' && (
                      <div className="text-right">
                        <div className="text-[10px] font-medium">{liveWeekday} · {liveDate}</div>
                        <div className="text-[28px] leading-none font-black text-lime-300">{liveSeconds}</div>
                        <div className="border-b-2 border-yellow-300 mt-1"></div>
                        <div className="text-[11px] font-medium mt-2 text-left">{locationName}</div>
                      </div>
                    )}
                    {watermarkId === 'compact-date' && (
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] [writing-mode:vertical-rl]">{liveNow.getFullYear()}</span>
                        <span className="text-[30px] leading-none font-black">{liveShortDate}</span>
                        <span className="text-[10px] leading-tight font-bold">{liveTime}<br />{liveWeekday}</span>
                      </div>
                    )}
                    {watermarkId === 'timestamp' && (
                      <div className="text-[12px] leading-relaxed font-medium">
                        <div>{locationName}</div>
                        <div>{liveDate} {liveSeconds}</div>
                      </div>
                    )}
                    {watermarkId === 'classic' && (
                      <div className="text-[12px] leading-relaxed">
                        <div className="font-bold">{liveWeekday}</div>
                        <div className="italic">{liveDate}</div>
                        <div className="italic">{liveSeconds}</div>
                        <div className="font-medium mt-3">{locationName}</div>
                      </div>
                    )}
                    {watermarkId === 'illustrated-card' && (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-slate-950/75 px-2.5 py-2">
                        <span className="w-9 h-9 bg-cyan-300 text-slate-900 text-[9px] font-black flex items-center justify-center">IMG</span>
                        <div>
                          <div className="text-[22px] leading-none font-black">{liveTime}</div>
                          <div className="text-[10px] mt-1">{locationName}</div>
                        </div>
                      </div>
                    )}
                    {watermarkId === 'illustrated-pin' && (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-slate-950/75 px-2.5 py-2">
                        <span className="w-8 h-8 rounded-full bg-yellow-300 text-slate-900 text-[9px] font-black flex items-center justify-center">IMG</span>
                        <div className="text-[10px] leading-relaxed">
                          <div className="font-bold">{liveDate} · {liveTime}</div>
                          <div>{locationName}</div>
                        </div>
                      </div>
                    )}
                    {watermarkId === 'illustrated-stamp' && (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-slate-950/80 px-2.5 py-2">
                        <span className="w-9 h-9 rounded-lg border border-white/70 text-[9px] font-black flex items-center justify-center">IMG</span>
                        <div className="text-[10px] leading-relaxed">
                          <div className="font-bold">CyanLocate</div>
                          <div>{locationName} · {liveTime}</div>
                        </div>
                      </div>
                    )}
                </div>
                <div className="mt-auto relative z-10 pb-12 pt-4 flex justify-around items-center px-8">
                    <button
                      onClick={() => setShowGallery(true)}
                      aria-label="Open photo gallery"
                      className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 overflow-hidden active:scale-95 transition-transform"
                    >
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=60" alt="Gallery" className="w-full h-full object-cover opacity-80" />
                    </button>
                    <button onClick={takePhoto} className="relative group active:scale-95 transition-transform">
                        <div className="w-20 h-20 rounded-full border-[5px] border-white/40 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full bg-white group-hover:scale-90 transition-transform duration-200"></div>
                        </div>
                        <div className="absolute -inset-1 rounded-full border-2 border-cyan-500/50 blur-sm animate-pulse"></div>
                    </button>
                    <button
                      onClick={() => setShowWatermarkPicker(true)}
                      aria-label="Choose watermark"
                      className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform"
                    >
                        <LayoutTemplate size={24} strokeWidth={2.3} />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform">
                        <SwitchCamera size={24} />
                    </button>
                </div>
            </>
        )}
    </div>
  );
};

export default CameraView;
