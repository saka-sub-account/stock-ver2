
import React from 'react';
import { Camera, Map, Info, ArrowLeft } from 'lucide-react';

interface ArMapProps {
  onBack: () => void;
}

export const ArMap: React.FC<ArMapProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="absolute top-0 w-full p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
         <button onClick={onBack} className="text-white p-2 rounded-full bg-white/10 backdrop-blur-md">
            <ArrowLeft size={24} />
         </button>
         <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Map size={18} /> 防災館AR都市模型
         </h2>
         <div className="w-10"></div>{/* Spacer */}
      </div>

      {/* AR Viewport Placeholder */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-stone-900">
         {/* Background Camera Effect */}
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542318569-8f0a0c4f8087?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
         
         {/* Grid Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom pointer-events-none"></div>

         {/* AR Pins */}
         <div className="absolute top-1/3 left-1/4 animate-bounce">
            <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded shadow-lg border border-blue-400">
               津波避難ビル
            </div>
            <div className="w-0.5 h-8 bg-blue-400 mx-auto"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full mx-auto"></div>
         </div>

         <div className="absolute top-1/2 right-1/4 animate-bounce delay-75">
            <div className="bg-red-600 text-white text-xs px-2 py-1 rounded shadow-lg border border-red-400">
               火災危険区域
            </div>
            <div className="w-0.5 h-8 bg-red-400 mx-auto"></div>
            <div className="w-2 h-2 bg-red-400 rounded-full mx-auto"></div>
         </div>

         {/* Coming Soon Overlay */}
         <div className="relative z-10 p-8 text-center max-w-sm mx-auto bg-black/60 backdrop-blur-md rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
               <Camera size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Coming Soon</h3>
            <p className="text-stone-300 mb-6 leading-relaxed">
               防災館の都市模型にスマホをかざすと、
               リアルタイムで浸水予測や避難経路が
               AR（拡張現実）で表示される機能です。
            </p>
            <div className="flex items-center justify-center gap-2 text-xs text-stone-400 bg-white/5 py-2 rounded-lg">
               <Info size={14} /> 公助データ連携実証実験中
            </div>
         </div>
      </div>
    </div>
  );
};
