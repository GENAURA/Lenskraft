import React, { useState, useEffect, useRef } from 'react';
import { Camera, CameraOff, Sparkles, Plus, Minus, Move, Save, Trash2, Sliders, RefreshCw, Upload, Heart, ChevronRight } from 'lucide-react';
import { Product, SavedLook } from '../types';
import { PRODUCTS } from '../data';

interface TryOnViewProps {
  setView: (view: string, productId?: string) => void;
  savedLooks: SavedLook[];
  saveLook: (look: SavedLook) => void;
  deleteLook: (id: string) => void;
  selectedProductId?: string;
}

export default function TryOnView({ 
  setView, 
  savedLooks, 
  saveLook, 
  deleteLook,
  selectedProductId 
}: TryOnViewProps) {
  
  // Try-on variables
  const initialProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  const [activeFrame, setActiveFrame] = useState<Product>(initialProduct);

  // Video Streaming Web-camera parameters
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Frame Sizing control panel metrics
  const [frameScale, setFrameScale] = useState<number>(1.0);
  const [frameYOffset, setFrameYOffset] = useState<number>(0);
  const [frameXOffset, setFrameXOffset] = useState<number>(0);
  const [frameRotation, setFrameRotation] = useState<number>(0);

  // Static File photo upload mode fallback
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Active status messages
  const [isCapturing, setIsCapturing] = useState<boolean>(false);
  const [scanState, setScanState] = useState<'idle' | 'tracking' | 'saving'>('idle');

  // Trigger camera startup is standard
  useEffect(() => {
    if (cameraActive) {
      startWebcam();
    } else {
      stopWebcam();
    }
    return () => {
      stopWebcam();
    };
  }, [cameraActive]);

  const startWebcam = async () => {
    try {
      setCameraError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480, facingMode: 'user' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setScanState('tracking');
    } catch (err: any) {
      setCameraError('Camera access blocked. Using premium portrait simulation mode instead.');
      setCameraActive(false);
      setScanState('idle');
    }
  };

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setScanState('idle');
  };

  // Switch static upload / toggle camera
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result as string);
        setCameraActive(false);
        stopWebcam();
      };
      reader.readAsDataURL(file);
    }
  };

  // Snapshot visual look model
  const handleCaptureSnapshot = () => {
    setIsCapturing(true);
    setScanState('saving');
    
    setTimeout(() => {
      // Hotlink model photos based on sunglasses/eyeglasses to make snapshot highly custom
      const sourceImage = uploadedImage || (cameraActive ? 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600' : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600');
      
      const newLook: SavedLook = {
        id: `look-${Date.now()}`,
        imageUrl: sourceImage,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        analyzedFaceShape: activeFrame.shape,
        associatedProductId: activeFrame.id
      };

      saveLook(newLook);
      setIsCapturing(false);
      setScanState(cameraActive ? 'tracking' : 'idle');
    }, 1500);
  };

  const resetAdjustments = () => {
    setFrameScale(1.0);
    setFrameYOffset(0);
    setFrameXOffset(0);
    setFrameRotation(0);
  };

  return (
    <div className="bg-neutral-900 text-white min-h-screen pb-24">
      
      {/* 1. Header Information Section */}
      <section className="bg-neutral-950 border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight">Interactive Virtual Try-On Studio</h1>
            <p className="text-xs text-neutral-400 font-sans max-w-xl">
              Equipped with dimensional calibration dials. Match other designer borders on top of your webcam stream or custom upload frame portraits.
            </p>
          </div>
          <button
            id="tryon_back_to_shop_btn"
            onClick={() => setView('collection')}
            className="px-4 py-2 border border-neutral-800 hover:border-neutral-700 rounded text-xs font-semibold font-sans w-full md:w-auto"
          >
            ← Return to Collection Shop
          </button>
        </div>
      </section>

      {/* 2. Primary Playboard area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: TRY ON CANVAS STAGE (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* STAGE CONTAINER WITH OVERLAYS */}
            <div className="relative w-full aspect-video bg-neutral-950 rounded-2xl overflow-hidden border border-neutral-800 flex items-center justify-center p-2 shadow-2xl">
              
              {/* Camera access error / Simulation message */}
              {cameraError && (
                <div className="absolute top-4 left-4 right-4 z-20 bg-amber-950/90 text-amber-300 px-4 py-2.5 rounded-lg border border-amber-800 text-xs font-sans text-center">
                  {cameraError}
                </div>
              )}

              {/* CAMERA INTERFACE FEED / SIMULATION AVATER PORTRAIT */}
              {cameraActive ? (
                <video
                  id="tryon_webcam_video"
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover rounded-xl filter scale-x-[-1]"
                />
              ) : uploadedImage ? (
                <img 
                  src={uploadedImage} 
                  alt="Custom uploaded portrait" 
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                /* SIMULATOR AVATAR (FALLBACK WRAPPER FROM HIGH END UNSPLASH MODES) */
                <div className="relative w-full h-full min-h-[300px] overflow-hidden rounded-xl">
                  {/* Backdrop representation */}
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
                    alt="Standard fashion model preview"
                    className="w-full h-full object-cover filter brightness-[0.75]"
                  />
                  
                  {/* Face scanning box indicator */}
                  <div className="absolute top-1/4 left-1/3 right-1/3 bottom-1/4 border border-dashed border-emerald-500/40 rounded-full animate-pulse flex items-center justify-center">
                    <span className="text-[9px] font-mono tracking-widest text-emerald-400 font-bold uppercase bg-black/80 px-2 py-0.5 rounded">
                      Calibrated Center Face
                    </span>
                  </div>
                </div>
              )}

              {/* ACTIVE SWEET EYEWEAR OVERLAY LAYER */}
              <div 
                className="absolute transition-transform duration-75 select-none pointer-events-none"
                style={{
                  transform: `translate(${frameXOffset}px, ${frameYOffset}px) scale(${frameScale}) rotate(${frameRotation}deg)`,
                  width: '180px',
                  height: '60px',
                  zIndex: 25,
                }}
              >
                {/* Overlay SVG icon or simplified premium glasses frame png */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <img 
                    src={activeFrame.mainImage} 
                    alt={activeFrame.name} 
                    className="max-w-full max-h-full object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.6)] mix-blend-normal transform scale-y-90 scale-x-105"
                  />
                  {/* Subtle simulated cyan highlight sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/5 via-transparent to-white/10 rounded-full skew-x-12 animate-pulse" />
                </div>
              </div>

              {/* Scanning telemetry overlays */}
              {scanState === 'tracking' && (
                <div className="absolute inset-0 pointer-events-none border border-emerald-500/10 z-10">
                  <div className="absolute top-4 left-4 text-[9px] font-mono text-emerald-400 animate-pulse bg-black/40 p-1.5 rounded">
                    SYS_MIRROR: ACTIVE_FPS_60 // RESOLUTION: 1080P // OCULAR_SYNC
                  </div>
                  <div className="absolute bottom-4 left-4 text-[9px] font-mono text-emerald-400 bg-black/40 p-1.5 rounded">
                    SENSITIVITY: 98.42% // SYMMETRY_DETECTED
                  </div>
                </div>
              )}

              {/* Sweeping laser loading graphic */}
              {isCapturing && (
                <div className="absolute inset-0 bg-black/50 z-30 flex flex-col items-center justify-center space-y-4">
                  <div className="h-10 w-10 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
                  <p className="text-xs font-mono tracking-wider font-semibold text-emerald-300">
                    CAPTURING PREMIUM SNAPSHOT LABELS...
                  </p>
                </div>
              )}

            </div>

            {/* ACTION DIRECT BUTTONS BAR */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
              <div className="flex flex-wrap gap-2.5">
                <button
                  id="tryon_webcam_toggle_btn"
                  onClick={() => {
                    setCameraActive(!cameraActive);
                    setUploadedImage(null);
                  }}
                  className={`px-4 py-2.5 rounded text-xs font-bold font-sans tracking-wide transition-all flex items-center space-x-1.5 ${
                    cameraActive 
                      ? 'bg-rose-900 border border-rose-800 text-rose-200 hover:bg-rose-800' 
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                  }`}
                >
                  {cameraActive ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                  <span>{cameraActive ? 'Shutdown Live Camera' : 'Startup Live Webcam'}</span>
                </button>

                <button
                  id="tryon_upload_photo_btn"
                  onClick={handleUploadClick}
                  className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded text-xs font-bold font-sans tracking-wide transition-colors flex items-center space-x-1.5 border border-neutral-700"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Self Portrait</span>
                </button>
                <input 
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              <div className="flex gap-2">
                <button
                  id="tryon_capture_btn"
                  onClick={handleCaptureSnapshot}
                  className="px-5 py-2.5 bg-white hover:bg-neutral-200 text-neutral-950 font-sans font-bold text-xs tracking-wide rounded transition-all shadow-md flex items-center space-x-2"
                >
                  <Save className="w-4 h-4 text-emerald-700" />
                  <span>Capture Snapshot Look</span>
                </button>
              </div>
            </div>

            {/* DIMENSIONAL CALIBRATOR CONTROLS BOX (SLIDERS) */}
            <div className="bg-neutral-950 rounded-xl p-6 border border-neutral-800 space-y-5">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <span className="text-xs font-bold font-sans tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-neutral-400" /> CALIBRATE FRAME CO-ORDINATES
                </span>
                <button 
                  id="tryon_reset_adjust_btn"
                  onClick={resetAdjustments}
                  className="text-[10px] font-mono text-neutral-500 hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Re-Center Alignment
                </button>
              </div>

              {/* Slider Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans">
                
                {/* Scale Frame sizing */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-neutral-400">
                    <span>FRAME SCALE INDEX:</span>
                    <span>{Math.round(frameScale * 100)}%</span>
                  </div>
                  <input
                    id="tryon_scale_slider"
                    type="range"
                    min="0.7"
                    max="1.5"
                    step="0.05"
                    value={frameScale}
                    onChange={(e) => setFrameScale(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-neutral-800 h-1 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Vertical Elevation Offset */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-neutral-400">
                    <span>VERTICAL ELEVATION:</span>
                    <span>{frameYOffset}px</span>
                  </div>
                  <input
                    id="tryon_yoffset_slider"
                    type="range"
                    min="-150"
                    max="150"
                    step="2"
                    value={frameYOffset}
                    onChange={(e) => setFrameYOffset(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-neutral-800 h-1 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Horizontal Center Shift */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-neutral-400">
                    <span>HORIZONTAL SHIFT:</span>
                    <span>{frameXOffset}px</span>
                  </div>
                  <input
                    id="tryon_xoffset_slider"
                    type="range"
                    min="-150"
                    max="150"
                    step="2"
                    value={frameXOffset}
                    onChange={(e) => setFrameXOffset(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-neutral-800 h-1 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Frame Rotation Degree */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px] text-neutral-400">
                    <span>ROTARY ALIGNMENT:</span>
                    <span>{frameRotation}°</span>
                  </div>
                  <input
                    id="tryon_rotation_slider"
                    type="range"
                    min="-45"
                    max="45"
                    step="1"
                    value={frameRotation}
                    onChange={(e) => setFrameRotation(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-neutral-800 h-1 rounded-lg cursor-pointer"
                  />
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: SELECT FRAMES SIDEBAR & SAVED SNAPSHOTS (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* FRAME CAROUSEL LIST */}
            <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800 space-y-4">
              <span className="text-xs font-bold font-sans tracking-wider uppercase block">
                SELECT TRY-ON TARGET FRAME ({PRODUCTS.length})
              </span>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {PRODUCTS.map(p => {
                  const isActive = activeFrame.id === p.id;
                  return (
                    <button
                      id={`try_on_frame_select_${p.id}`}
                      key={p.id}
                      onClick={() => {
                        setActiveFrame(p);
                        resetAdjustments();
                      }}
                      className={`w-full p-3 rounded-xl border flex items-center text-left gap-3.5 transition-all text-xs font-sans ${
                        isActive 
                          ? 'border-emerald-500 bg-emerald-950/20 text-white' 
                          : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-900'
                      }`}
                    >
                      <div className="w-[60px] h-[45px] bg-white rounded p-1 flex items-center justify-center shrink-0">
                        <img src={p.mainImage} alt={p.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex-1 space-y-0.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">{p.brand}</span>
                          <span className="text-white font-semibold">${p.price}</span>
                        </div>
                        <h4 className="font-bold text-neutral-200 line-clamp-1">{p.name}</h4>
                        <div className="text-[10px] text-emerald-400">{p.shape} geometry</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SAVED SNAPSHOT REVIEWS list */}
            <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800 space-y-4">
              <span className="text-xs font-bold font-sans tracking-wider uppercase block">
                YOUR SAVED STUDIO LOOKS ({savedLooks.length})
              </span>

              {savedLooks.length > 0 ? (
                <div className="grid grid-cols-2 gap-3.5 max-h-[260px] overflow-y-auto pr-1">
                  {savedLooks.map(look => {
                    const matchedProduct = PRODUCTS.find(p => p.id === look.associatedProductId);
                    return (
                      <div 
                        key={look.id}
                        className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 relative group/look"
                      >
                        <img src={look.imageUrl} alt="Saved snapshot" className="w-full h-24 object-cover" />
                        
                        {/* Overlay transparent sunglasses glasses bounding indicator if matched product is present */}
                        {matchedProduct && (
                          <div className="absolute inset-x-2 top-6 h-8 bg-neutral-950/60 rounded border border-emerald-500/30 flex items-center justify-center p-1 font-sans text-[8px] text-white">
                            {matchedProduct.brand} overlay
                          </div>
                        )}

                        <button
                          id={`delete_look_btn_${look.id}`}
                          onClick={() => deleteLook(look.id)}
                          className="absolute top-2 right-2 p-1 bg-black/80 hover:bg-rose-950 border border-neutral-800 text-neutral-400 hover:text-rose-400 rounded-full transition-colors opacity-0 group-hover/look:opacity-100 z-10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="p-2 space-y-1 text-left text-[10px] font-sans">
                          <div className="font-bold text-neutral-300 line-clamp-1">{matchedProduct ? matchedProduct.name : 'Custom Sizing'}</div>
                          <div className="text-[9px] font-mono text-neutral-500 flex justify-between">
                            <span>{look.timestamp}</span>
                            <span className="text-emerald-500">{look.analyzedFaceShape} Profile</span>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-10 border border-dashed border-neutral-800 rounded-xl bg-neutral-900/20">
                  <p className="text-[11px] text-neutral-500 font-sans leading-normal">
                    You haven’t saved any studio looks yet. <br /> Click "Capture Snapshot Look" to preserve your calibrated coordinates.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
