import { useState, useRef } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { api } from '@/services/api';
import { UploadCloud, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DiseaseDetection() {
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<{disease: string, confidence: number, recommendation: string} | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleScan = async () => {
    if (!file) return;
    setIsScanning(true);
    setResult(null);
    try {
      const res = await api.ai.detectDisease(file);
      setResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-y-auto bg-harvest-bg text-harvest-dark font-sans hide-scrollbar p-6 lg:p-10">
      
      {/* Header Row */}
      <div className="mb-8">
        <h1 className="text-4xl text-harvest-dark font-bold tracking-tight">Disease Detection</h1>
        <div className="text-harvest-sage text-sm font-bold tracking-wide mt-1 uppercase">
          Neural Plant Pathology Diagnostic Scan
        </div>
      </div>

      <div className="max-w-4xl space-y-6">
        <Card className="flex flex-col items-center justify-center p-12 overflow-hidden relative bg-white rounded-[2.5rem] border border-[#EAE8DF] shadow-sm">
          {isScanning && (
            <div className="absolute inset-0 bg-[#f4f7e6]/50 z-0">
              <div className="w-full h-1 bg-harvest-sage absolute top-0 animate-[pulse_1s_ease-in-out_infinite]" />
            </div>
          )}
          
          <div className="relative z-10 w-full text-center space-y-8">
            {!file ? (
              <div 
                className="border-2 border-dashed border-gray-300 rounded-3xl p-12 bg-gray-50 hover:border-harvest-sage hover:bg-[#f4f7e6]/25 transition-all cursor-pointer group shadow-inner"
                onClick={() => fileRef.current?.click()}
              >
                <div className="w-16 h-16 bg-white rounded-2xl border border-gray-200 shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8 text-harvest-sage" />
                </div>
                <h3 className="text-xl font-bold text-harvest-dark mb-2">Click or drag image to upload</h3>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Supports JPG, PNG formats up to 10MB</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="w-56 h-56 mx-auto rounded-[2rem] overflow-hidden border border-gray-200 shadow-lg relative">
                  <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-full object-cover" />
                  {isScanning && (
                    <div className="absolute inset-0 bg-harvest-sage/30 mix-blend-hard-light flex flex-col justify-end">
                       <div className="h-full bg-harvest-lime/40 animate-[pulse_1.5s_ease-in-out_infinite]" />
                    </div>
                  )}
                </div>
                {!result && !isScanning && (
                  <div className="flex justify-center gap-3">
                    <Button variant="outline" onClick={() => setFile(null)} className="rounded-full px-6 bg-white border border-[#EAE8DF] hover:bg-gray-50 text-harvest-dark font-semibold h-11">
                      Remove
                    </Button>
                    <Button onClick={handleScan} className="rounded-full px-8 bg-harvest-dark text-white hover:bg-harvest-dark/95 font-semibold h-11 transition-all shadow-sm">
                      Scan Crop Image
                    </Button>
                  </div>
                )}
              </div>
            )}
            
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileRef}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            
            {isScanning && (
              <div className="text-harvest-sage animate-pulse font-bold tracking-widest text-xs uppercase bg-white py-2.5 px-6 rounded-full inline-block border border-[#EAE8DF] shadow-sm">
                Analyzing Visual Foliage Data...
              </div>
            )}
          </div>
        </Card>

        {result && (
          <Card className="border-harvest-sage/20 bg-[#f4f7e6]/60 rounded-[2.5rem] p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row gap-5">
               <div className="shrink-0 mt-1 bg-white border border-[#EAE8DF] shadow-sm rounded-2xl h-12 w-12 flex items-center justify-center text-amber-500">
                 <AlertCircle className="w-6 h-6 text-amber-500" />
               </div>
               <div className="flex-1">
                 <div className="flex flex-wrap items-center gap-3 mb-3">
                   <h3 className="text-2xl font-bold text-harvest-dark">{result.disease}</h3>
                   <span className="text-harvest-sage text-xs font-bold border border-harvest-sage/20 px-3 py-1 rounded-full bg-white shadow-sm flex items-center gap-1.5">
                     <CheckCircle2 className="w-3.5 h-3.5 text-harvest-sage" />
                     {result.confidence}% Match Confidence
                   </span>
                 </div>
                 <p className="text-harvest-dark/90 text-sm leading-relaxed mb-6 bg-white p-5 rounded-2xl border border-[#EAE8DF] shadow-inner font-medium">
                   {result.recommendation}
                 </p>
                 <Button variant="default" className="rounded-full px-8 bg-harvest-dark text-white hover:bg-harvest-dark/95 font-semibold h-11 transition-all shadow-sm text-sm" onClick={() => setFile(null)}>
                   Clear & Scan Another
                 </Button>
               </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
