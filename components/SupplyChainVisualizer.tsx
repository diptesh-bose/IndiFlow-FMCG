import React from 'react';
import { Product, SupplyChainStage } from '../types';

interface Props {
  product: Product;
}

const SupplyChainVisualizer: React.FC<Props> = ({ product }) => {
  const getIconForStage = (stage: SupplyChainStage) => {
    switch (stage) {
      case SupplyChainStage.SOURCING: return '🌱';
      case SupplyChainStage.PROCESSING: return '🏭';
      case SupplyChainStage.DISTRIBUTION: return '🚚';
      case SupplyChainStage.RETAIL: return '🏪';
      case SupplyChainStage.CONSUMPTION: return '🏠';
      default: return '📍';
    }
  };

  const getColorForStage = (stage: SupplyChainStage) => {
    switch (stage) {
      case SupplyChainStage.SOURCING: return 'bg-green-100 text-green-700 border-green-300';
      case SupplyChainStage.PROCESSING: return 'bg-orange-100 text-orange-700 border-orange-300';
      case SupplyChainStage.DISTRIBUTION: return 'bg-blue-100 text-blue-700 border-blue-300';
      case SupplyChainStage.RETAIL: return 'bg-purple-100 text-purple-700 border-purple-300';
      case SupplyChainStage.CONSUMPTION: return 'bg-rose-100 text-rose-700 border-rose-300';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
        <span className="mr-2">🇮🇳</span> Supply Chain Journey (Point A to Point Z)
      </h3>
      
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200"></div>

        <div className="space-y-8">
          {product.supplyChain.map((node, index) => (
            <div key={index} className="relative flex items-start group">
              {/* Icon Node */}
              <div className={`
                flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 text-xl
                ${getColorForStage(node.stage)}
                transition-transform duration-300 group-hover:scale-110
              `}>
                {getIconForStage(node.stage)}
              </div>

              {/* Content */}
              <div className="ml-6 flex-1 pt-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1">
                  <h4 className="text-md font-semibold text-slate-800 uppercase tracking-wide text-xs">
                    {node.stage}
                  </h4>
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                    Step {index + 1}
                  </span>
                </div>
                <h5 className="text-lg font-bold text-slate-700">{node.location}</h5>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {node.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100">
        <h4 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">Raw Material Source</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.rawMaterials.map((mat) => (
                <div key={mat.id} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold text-slate-800">{mat.name}</p>
                            <p className="text-xs text-slate-500 mt-1">{mat.originRegion} • {mat.specificLocation}</p>
                        </div>
                        <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded border border-green-100">
                            {mat.seasonality}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SupplyChainVisualizer;