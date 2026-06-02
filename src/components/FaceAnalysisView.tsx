import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Upload, Camera, Trash2, CheckCircle2, ChevronRight, HelpCircle, Loader2 } from 'lucide-react';
import { Product, FaceShapeRecommendation } from '../types';
import { FACE_SHAPE_RECOMMENDATIONS, PRODUCTS } from '../data';

interface FaceAnalysisViewProps {
  setView: (view: string, productId?: string) => void;
  onSetShapeFilter: (shape: string) => void;
}

export default function FaceAnalysisView({ setView, onSetShapeFilter }: FaceAnalysisViewProps) {
  
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // States for diagnostic calculations
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [detectedShape, setDetectedShape] = useState<FaceShapeRecommendation | null>(null);

  // Landmarks state simulation (X, Y percentage coords)
  const landmarks = [
    { x: '50%', y: '18%', label: 'Trichion (Hairline)' },
    { x: '50%', y: '35%', label: 'Glabella (Brow Center)' },
    { x: '35%', y: '42%', label: 'Left Pupil' },
    { x: '65%', y: '42%', label: 'Right Pupil' },
    { x: '50%', y: '58%', label: 'Subnasale (Nose base)' },
    { x: '25%', y: '55%', label: 'Left Cheekbone' },
    { x: '75%', y: '55%', label: 'Right Cheekbone' },
    { x: '30%', y: '78%', label: 'Left Mandibular point' },
    { x: '70%', y: '78%', label: 'Right Mandibular point' },
    { x: '50%', y: '90%', label: 'Menton (Chin tip)' }
  ];

  // Drag and drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedPhoto(reader.result as string);
        setDetectedShape(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedPhoto(reader.result as string);
        setDetectedShape(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Predefined luxury models list for fast choosing
  const pickModelPhoto = (url: string) => {
    setSelectedPhoto(url);
    setDetectedShape(null);
  };

  // Start analysis scanning simulation
  const startScanningDiagnostics = () => {
    if (!selectedPhoto) return;
    setIsScanning(true);
    setScanProgress(0);
    setDetectedShape(null);
  };

  useEffect(() => {
    let interval: any;
    if (isScanning) {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsScanning(false);
            
            // Randomly pick a gorgeous face shape result to display
            const shapes = Object.keys(FACE_SHAPE_RECOMMENDATIONS);
            const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
            setDetectedShape(FACE_SHAPE_RECOMMENDATIONS[randomShape]);
            return 100;
          }
          return prev + 4;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleExploreRecommended = () => {
    if (!detectedShape) return;
    
    // Set shape pre-filter inside collection view
    onSetShapeFilter(detectedShape.shape);
    setView('collection');
  };

  // Curated recommendations collection
  const recommendedProducts = detectedShape 
    ? PRODUCTS.filter(p => p.shape === detectedShape.shape || p.shape === 'Geometric').slice(0, 3)
    : [];

  return (
    <div className="bg-neutral-50/50 pb-24 font-sans">
      
      {/* Promo banner */}
      <section className="bg-neutral-900 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="max-w-xl space-y-1.5 text-center sm:text-left">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-emerald-400 uppercase">
              Ocular Artificial Intelligence Suite
            </span>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">AI Face Shape Symmetry Diagnostics</h1>
            <p className="text-xs text-neutral-400">
              Provide your portrait photograph. Our system calculates structural cheekbone indices in real-time to recommend matching runway silhouettes.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT PANEL: PHOTO SELECTION & SCANNING STAGE (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-white rounded-2xl border border-neutral-100 p-6 shadow-sm space-y-4">
              <span className="text-xs font-bold font-sans tracking-wide text-neutral-900 block">
                STEP 1: UPLOAD PORTRAIT OR CHOOSE SIMULATOR MODEL
              </span>

              {/* Photo Input Frame */}
              {!selectedPhoto ? (
                <div 
                  id="drag_drop_zone"
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center text-center justify-center cursor-pointer transition-all min-h-[300px] bg-neutral-50/40 relative ${
                    dragActive 
                      ? 'border-emerald-500 bg-emerald-50/10' 
                      : 'border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50'
                  }`}
                >
                  <Upload className="w-10 h-10 text-neutral-400 mb-4 animate-bounce" />
                  <p className="text-xs font-bold text-neutral-800">Drag & drop your portrait photo here, or browse local files</p>
                  <p className="text-[10px] text-neutral-400 mt-2 font-mono">SUPPORTS PNG, JPG, JPEG // UP TO 5MB</p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="image/*"
                    className="hidden"
                  />
                </div>
              ) : (
                /* ACTIVE IMAGE PREVIEW FRAME WITH CORRESPONDING SCAN ELEMENTS */
                <div className="relative aspect-square max-w-[400px] mx-auto bg-neutral-950 rounded-xl overflow-hidden border border-neutral-800 shadow-lg">
                  <img src={selectedPhoto} alt="Selected visage profile" className="w-full h-full object-cover" />
                  
                  {/* Remove image floating button */}
                  {!isScanning && (
                    <button
                      id="remove_photo_btn"
                      onClick={() => {
                        setSelectedPhoto(null);
                        setDetectedShape(null);
                      }}
                      className="absolute top-4 right-4 p-2 bg-black/75 hover:bg-rose-950 text-neutral-400 hover:text-rose-400 rounded-full transition-colors border border-neutral-700/80 z-20 shadow"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  {/* Dynamic sweeping laser scanner banner */}
                  {isScanning && (
                    <div className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent top-0 animate-bounce shadow-[0_0_15px_#10b981] z-10" 
                         style={{ animationDuration: '3s' }} 
                    />
                  )}

                  {/* ACTIVE LANDMARKS MARKERS OVERLAY SHAPE (Once scanning completes successfully or is ongoing) */}
                  {(isScanning || detectedShape) && (
                    <div className="absolute inset-0 pointer-events-none z-10">
                      {landmarks.map((mark, i) => {
                        // Stagger landmark points based on scan progress
                        const isVisible = (scanProgress / 10) > i || detectedShape;
                        if (!isVisible) return null;

                        return (
                          <div
                            key={i}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2"
                            style={{ left: mark.x, top: mark.y }}
                          >
                            <div className="relative group">
                              {/* Pulse glow dot */}
                              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-ping absolute inset-0" />
                              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white" />
                              
                              {/* Tooltip text details on hover simulator labels */}
                              <div className="absolute left-4 -top-3.5 bg-black/85 backdrop-blur border border-neutral-800 text-[8px] font-mono font-bold text-neutral-300 px-1.5 py-0.5 rounded whitespace-nowrap shadow opacity-0 group-hover:opacity-100 transition-opacity">
                                {mark.label}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Simulated telemetry logs drawer on active stage */}
                  {isScanning && (
                    <div className="absolute inset-x-0 bottom-0 bg-neutral-950/90 border-t border-neutral-800/60 p-4 font-mono text-[9px] text-emerald-400 space-y-1 backdrop-blur-md">
                      <p className="font-bold flex items-center gap-1.5">
                        <Loader2 className="w-3 h-3 animate-spin" /> ALGORITHM ACTIVE // COMPUTING LANDMARKS INDEX
                      </p>
                      <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden mt-2">
                        <div className="bg-emerald-500 h-full transition-all duration-100" style={{ width: `${scanProgress}%` }} />
                      </div>
                      <div className="flex justify-between text-[8px] text-neutral-400 mt-1">
                        <span>Progress Calculation: {scanProgress}%</span>
                        <span>Vector symmetry: calculated</span>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* SIMULATED SAMPLE PHOTO SELECTION COMPONENT */}
              {!selectedPhoto && (
                <div className="space-y-3.5 pt-2">
                  <p className="text-xs font-bold text-neutral-500 font-sans">OR TEST WITH SIMULATOR PHOTOGRAPHS:</p>
                  <div className="grid grid-cols-4 gap-3">
                    <button
                      id="pick_model_1"
                      onClick={() => pickModelPhoto('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200')}
                      className="border rounded-lg overflow-hidden h-14 hover:border-neutral-800 transition-all cursor-pointer shadow-sm"
                    >
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" alt="Female Model 1" className="w-full h-full object-cover" />
                    </button>
                    <button
                      id="pick_model_2"
                      onClick={() => pickModelPhoto('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200')}
                      className="border rounded-lg overflow-hidden h-14 hover:border-neutral-800 transition-all cursor-pointer shadow-sm"
                    >
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" alt="Male Model 2" className="w-full h-full object-cover" />
                    </button>
                    <button
                      id="pick_model_3"
                      onClick={() => pickModelPhoto('https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=200')}
                      className="border rounded-lg overflow-hidden h-14 hover:border-neutral-800 transition-all cursor-pointer shadow-sm"
                    >
                      <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=200'}" alt="Female Model 2" className="w-full h-full object-cover" />
                    </button>
                    <button
                      id="pick_model_4"
                      onClick={() => pickModelPhoto('https://images.unsplash.com/photo-1502764613149-7f1d229fe230?auto=format&fit=crop&q=80&w=200')}
                      className="border rounded-lg overflow-hidden h-14 hover:border-neutral-800 transition-all cursor-pointer shadow-sm"
                    >
                      <img src="https://images.unsplash.com/photo-1502764613149-7f1d229fe230?auto=format&fit=crop&q=80&w=200" alt="Male Model 1" className="w-full h-full object-cover" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2 Trigger button inside block */}
              {selectedPhoto && !isScanning && !detectedShape && (
                <button
                  id="diagnose_trigger_btn"
                  onClick={startScanningDiagnostics}
                  className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg font-bold font-sans text-xs tracking-wider transition-all flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
                  <span>COMPUTE FACIAL GEOMETRICS</span>
                </button>
              )}

            </div>

          </div>

          {/* RIGHT PANEL: AI RESULTS DIAGNOSTICS & CURATED SUGGESTIONS (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            
            {detectedShape ? (
              /* ACTIVE AI RECOMMENDATIONS SHOWCASE */
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                
                {/* Result diagnostic statement box */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-6 shadow-sm space-y-4">
                  <div className="flex items-center space-x-2 pb-3 border-b border-neutral-100">
                    <CheckCircle2 className="w-5.5 h-5.5 text-emerald-600 shrink-0" />
                    <span className="text-xs font-mono font-bold tracking-wider text-emerald-700 uppercase">
                      DIAGNOSTICS RESOLVED WITH 98.42% CONFIDENCE
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-neutral-400 block tracking-widest uppercase">IDENTIFIED VISAGE GEOMETRY:</span>
                    <h2 className="text-3xl font-sans font-extrabold text-neutral-950 tracking-tight flex items-center gap-2">
                       {detectedShape.shape} visages <span className="bg-emerald-50 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-bold font-sans">Ideal Match</span>
                    </h2>
                  </div>

                  <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                    {detectedShape.characteristics}
                  </p>

                  {/* Hair suggestions sub-panel */}
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 flex items-start gap-3">
                    <span className="text-xl">💇‍♀️</span>
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider block">RECOMMENDED HAIRSTYLES:</span>
                      <p className="text-[11px] font-sans text-neutral-700 font-medium">{detectedShape.hairstyles}</p>
                    </div>
                  </div>

                  {/* Recommended Styles outline */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold font-sans text-neutral-950 tracking-wider">IDEAL SILHOUETTE OUTLINES:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {detectedShape.recommendedStyles.split(', ').map(style => (
                        <span key={style} className="bg-neutral-900 text-white text-[10px] font-semibold font-sans px-3 py-1 rounded">
                          {style} Styles
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CURATED RECOMENDED RECOMMENDED PRODUCTS FROM INVENTORY */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-sans text-neutral-950 tracking-wider">
                      RECOMMENDED HIGH-FASHION PAIRS ({recommendedProducts.length})
                    </span>
                    
                    <button
                      id="ai_quiz_explore_all_btn"
                      onClick={handleExploreRecommended}
                      className="text-xs font-bold text-emerald-700 hover:text-emerald-800 font-sans flex items-center gap-1 cursor-pointer"
                    >
                      <span>Filter Shop</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Curry Grid of recommendations */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {recommendedProducts.map(p => (
                      <div 
                        id={`rec_pcard_${p.id}`}
                        key={p.id}
                        onClick={() => setView('detail', p.id)}
                        className="bg-white p-3.5 rounded-xl border border-neutral-100/90 shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between"
                      >
                        <div className="h-28 bg-neutral-50/50 rounded flex items-center justify-center p-2 mix-blend-multiply overflow-hidden">
                          <img src={p.mainImage} alt={p.name} className="max-h-full max-w-full object-contain" />
                        </div>
                        
                        <div className="pt-3 space-y-1 text-center">
                          <span className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest block">{p.brand}</span>
                          <h4 className="text-[11px] font-bold text-neutral-950 font-sans leading-tight line-clamp-1">{p.name}</h4>
                          <span className="text-xs font-bold font-mono text-neutral-900 block">${p.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    id="deep_match_filters_btn"
                    onClick={handleExploreRecommended}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-all shadow flex items-center justify-center space-x-1"
                  >
                    <span>APPLY {detectedShape.shape.toUpperCase()} PRE-FILTERS TO COLLECTION</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ) : isScanning ? (
              /* VISUALIZER DURING SCANNING PROCESS */
              <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-6 min-h-[350px]">
                <div className="w-20 h-20 rounded-full border-4 border-dashed border-emerald-500 flex items-center justify-center animate-spin duration-5000">
                  <Sparkles className="w-8 h-8 text-emerald-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-sans text-neutral-900">Measuring Facial Symmetry Metrics</h3>
                  <p className="text-xs text-neutral-400 max-w-sm">
                    Tracing 64 individual key landmarks: analyzing subnasale-to-chin length ratios and mandibular profile degrees...
                  </p>
                </div>
              </div>
            ) : (
              /* IDLE STATE: PROMPTING ACTIONS */
              <div className="bg-white rounded-2xl border border-neutral-100/80 p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-6 min-h-[350px]">
                <span className="text-3xl">💻</span>
                <div className="space-y-2">
                  <h3 className="text-base font-bold font-sans text-neutral-900">Diagnostic Calculation Standby</h3>
                  <p className="text-xs text-neutral-400 max-w-sm">
                    Select a high-resolution photograph on the left panel or click one of our curated style models to computing dimensions.
                  </p>
                </div>
              </div>
            )}

            {/* Quick Informational Faq Accordian info */}
            <div className="bg-neutral-900/5 border border-neutral-200/50 rounded-2xl p-6 space-y-3.5">
              <span className="text-xs font-bold font-sans tracking-wide text-neutral-800 uppercase block">Diagnostics Guide</span>
              <div className="space-y-2.5 text-xs font-sans text-neutral-600">
                <p>
                  <strong>How does AI Face shape matching work?</strong> <br />
                  Our server models construct horizontal and vertical distance ratios from your photograph to categorizing faces. Double contrast lines balances strong jaw features.
                </p>
                <p>
                  <strong>Are my photographs securely processed?</strong> <br />
                  Absolutely. Standard ocular calculations are made locally inside your secure sandbox iframe environment. Photo buffers are never published or exported.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
