/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, Box, PlayCircle } from 'lucide-react';

// --- MOCK DATA ---
const MODELS = [
  {
    id: 'kzs-1218',
    name: 'КЗС-1218 «ДЕСНА-ПОЛЕСЬЕ»',
    type: 'Зерноуборочный комбайн',
    specs: {
      power: '330 л.с.',
      capacity: '12 кг/с',
      grainTank: '8 м³',
      width: '7 м'
    }
  },
  {
    id: 'fs80',
    name: 'FS80 ПАЛЕССЕ',
    type: 'Кормоуборочный комбайн',
    specs: {
      power: '450 л.с.',
      capacity: '160 т/ч',
      width: '4.5 м',
      weight: '11.5 т'
    }
  },
  {
    id: 'gs2124',
    name: 'GS2124',
    type: 'Зерноуборочный комбайн',
    specs: {
      power: '530 л.с.',
      capacity: '24 кг/с',
      grainTank: '10.5 м³',
      width: '9.2 м'
    }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'scanner' | 'catalog' | 'instruction'>('scanner');
  const [selectedProduct, setSelectedProduct] = useState<typeof MODELS[0] | null>(null);

  return (
    <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
      {/* Smartphone Container Wrapper */}
      <div className="w-full h-full sm:w-[400px] sm:h-[800px] sm:rounded-[40px] bg-white text-[#333333] font-sans flex flex-col shadow-2xl overflow-hidden relative border-[12px] border-zinc-800 mx-auto">
        
        {/* Simulated Status Bar */}
        <div className="w-full h-7 bg-white px-6 flex items-center justify-between text-[11px] font-bold text-gray-800 shrink-0 relative z-30">
          <span>14:30</span>
          <div className="flex items-center gap-1.5">
            <span>LTE 84%</span>
            <div className="w-5 h-2.5 border-2 border-gray-800 rounded-sm p-[1px] relative">
              <div className="bg-gray-800 h-full w-[84%]"></div>
              <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-0.5 h-1 bg-gray-800"></div>
            </div>
          </div>
        </div>

        {/* Top Header */}
        <header className="w-full bg-white h-[60px] flex items-center justify-between px-4 shrink-0 z-20 relative border-b-4 border-[#D1232A]">
          <div className="flex items-center gap-2">
            {/* Logo Approximation */}
            <div className="relative w-8 h-8 flex items-center justify-center text-[#D1232A]">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6"/>
                <path d="M50 80 V40 M30 65 C 30 65, 30 35, 50 20 C 70 35, 70 65, 70 65 M40 85 h20 M40 40 h20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M50 30 L45 40 L55 40 Z" fill="currentColor" />
              </svg>
            </div>
            <span className="text-[#D1232A] font-black text-lg tracking-tighter uppercase mt-0.5">
              ГОМСЕЛЬМАШ
            </span>
          </div>
          <div className="text-[#1a365d] font-bold text-[11px] leading-tight text-right tracking-widest uppercase">
            АГРОПОМОЩНИК
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow overflow-y-auto relative bg-[#FAFAFA]">
          {/* Default Tab: Scanner */}
          {activeTab === 'scanner' && (
            <div className="h-full flex flex-col bg-black">
              <div className="flex-grow relative flex flex-col items-center justify-center">
                
                {/* Scanner Frame */}
                <div className="relative w-64 h-64 border-2 border-dashed border-[#D1232A] flex flex-col items-center justify-center mb-8">
                  <div className="absolute -top-[2px] -left-[2px] w-8 h-8 border-t-[6px] border-l-[6px] border-[#D1232A]"></div>
                  <div className="absolute -top-[2px] -right-[2px] w-8 h-8 border-t-[6px] border-r-[6px] border-[#D1232A]"></div>
                  <div className="absolute -bottom-[2px] -left-[2px] w-8 h-8 border-b-[6px] border-l-[6px] border-[#D1232A]"></div>
                  <div className="absolute -bottom-[2px] -right-[2px] w-8 h-8 border-b-[6px] border-r-[6px] border-[#D1232A]"></div>
                  
                  <div className="w-[80%] h-[2px] bg-red-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_4px_rgba(220,38,38,0.7)] animate-pulse"></div>
                </div>
                
                <p className="text-white font-bold text-sm tracking-widest uppercase drop-shadow-md">Наведите камеру на QR-код</p>
              </div>
            </div>
          )}

          {/* Catalog Tab */}
          {activeTab === 'catalog' && (
            <div className="p-4 space-y-4 pb-28">
              <h2 className="text-lg font-bold text-[#D1232A] uppercase tracking-widest text-center mt-2">Продукция</h2>
              {MODELS.map((model) => (
                <div 
                  key={model.id}
                  onClick={() => setSelectedProduct(model)}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4 active:scale-[0.98] transition-transform cursor-pointer hover:border-[#D1232A]/30"
                >
                  <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center shrink-0">
                    <Box className="w-8 h-8 text-gray-300" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="font-bold text-[#333] leading-tight text-sm uppercase">{model.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{model.type}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Instruction Tab */}
          {activeTab === 'instruction' && (
            <div className="p-4 pb-24 flex flex-col items-center justify-center h-full text-center bg-white">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl mb-4"></div>
              <h2 className="font-bold text-gray-400 mb-2 uppercase tracking-wider">Общие Инструкции</h2>
              <p className="text-xs text-gray-300 max-w-[200px]">Выберите агрегат в каталоге</p>
            </div>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 w-full h-[88px] bg-white flex items-center justify-around shrink-0 pb-4 z-20">
          <NavItem 
            label="СКАНЕР" 
            isActive={isActiveTab('scanner')} 
            onClick={() => setActiveTab('scanner')} 
          />
          <NavItem 
            label="КАТАЛОГ" 
            isActive={isActiveTab('catalog')} 
            onClick={() => setActiveTab('catalog')} 
          />
          <NavItem 
            label="ИНСТРУКТ." 
            isActive={isActiveTab('instruction')} 
            onClick={() => setActiveTab('instruction')} 
          />
        </nav>

        {/* Product Details Overlay */}
        {selectedProduct && (
          <ProductDetails 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </div>
    </div>
  );

  function isActiveTab(tab: string) {
    return activeTab === tab;
  }
}

function NavItem({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) {
  return (
    <div 
      className={`flex flex-col items-center justify-center w-24 h-full cursor-pointer transition-colors pt-3 ${isActive ? 'text-[#D1232A]' : 'text-gray-300 hover:text-gray-400'}`}
      onClick={onClick}
    >
      <div className={`mb-2 w-8 h-8 rounded-[6px] transition-colors ${isActive ? 'bg-[#D1232A]' : 'bg-gray-100'}`}></div>
      <span className={`text-[10px] font-black uppercase tracking-wider`}>{label}</span>
    </div>
  );
}

function ProductDetails({ product, onClose }: { product: typeof MODELS[0], onClose: () => void }) {
  const [viewTab, setViewTab] = useState<'3d' | 'video'>('3d');

  return (
    <div className="absolute inset-0 bg-white z-30 flex flex-col animate-in slide-in-from-right-full duration-300 overflow-hidden pt-7"> {/* pt-7 to offset status bar */}
      {/* Inner Header */}
      <div className="h-[60px] bg-white border-b border-gray-100 flex items-center px-4 shrink-0 shadow-sm relative z-10">
        <button onClick={onClose} className="p-2 -ml-2 text-gray-500 hover:text-[#D1232A] transition-colors rounded-full">
          <ChevronLeft size={28} />
        </button>
        <div className="flex flex-col ml-2">
           <span className="font-bold text-sm leading-tight text-[#333] uppercase">{product.name}</span>
           <span className="text-[10px] text-gray-400 uppercase tracking-wider">{product.type}</span>
        </div>
      </div>

      {/* Center Media Area */}
      <div className="flex-grow flex flex-col relative bg-[#FAFAFA]">
        {/* Media Type Tabs Overlay */}
        <div className="absolute top-4 inset-x-4 z-20">
          <div className="flex bg-white shadow-md rounded-lg p-1 border border-gray-100">
            <button 
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider rounded-md transition-colors ${viewTab === '3d' ? 'bg-[#D1232A] text-white' : 'bg-white text-gray-400'}`}
              onClick={() => setViewTab('3d')}
            >
              3D ПРОСМОТР
            </button>
            <button 
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider rounded-md transition-colors ${viewTab === 'video' ? 'bg-[#D1232A] text-white' : 'bg-white text-gray-400'}`}
              onClick={() => setViewTab('video')}
            >
              ВИДЕО
            </button>
          </div>
        </div>

        {viewTab === '3d' ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="w-48 h-48 border-[8px] border-gray-100 rounded-full flex items-center justify-center">
               <Box className="w-16 h-16 text-gray-300" />
            </div>
            <p className="mt-8 text-xs font-bold tracking-widest text-[#D1232A] uppercase">ВРАЩАЙТЕ МОДЕЛЬ 360°</p>
          </div>
        ) : (
           <div className="absolute inset-0 flex flex-col bg-black">
             <div className="flex-grow relative flex items-center justify-center">
                <PlayCircle className="w-20 h-20 text-white/90 drop-shadow-lg relative z-10 cursor-pointer hover:scale-110 transition-transform" />
             </div>
           </div>
        )}
      </div>

      {/* Bottom Specs Area */}
      <div className="bg-white shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-20 relative px-6 py-6 border-t border-gray-100">
        <h4 className="text-xs font-black text-[#D1232A] uppercase tracking-widest mb-4">Технические Характеристики</h4>
        <div className="grid grid-cols-2 gap-y-5 gap-x-6">
          <SpecItem label="Мощность" value={product.specs.power} />
          <SpecItem label="Пропускная сп." value={product.specs.capacity} />
          <SpecItem label="Бункер / Масса" value={product.specs.grainTank || product.specs.weight || '-'} />
          <SpecItem label="Ширина захвата" value={product.specs.width} />
        </div>
      </div>
    </div>
  );
}

function SpecItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col border-b border-gray-100 pb-2">
      <span className="text-[10px] text-gray-400 mb-1 tracking-wide">{label}</span>
      <span className="text-sm font-bold text-[#333] tracking-tight">{value}</span>
    </div>
  );
}



