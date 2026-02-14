import React, { useState, useEffect } from 'react';
import { db } from './services/mockDb';
import { generateProductDetails } from './services/geminiService';
import { Product, RegionZone } from './types';
import Dashboard from './components/Dashboard';
import SupplyChainVisualizer from './components/SupplyChainVisualizer';
import { HashRouter } from 'react-router-dom';

// Simple Icons
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const PackageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
);

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'catalog'>('dashboard');

  useEffect(() => {
    setProducts(db.getAllProducts());
  }, []);

  const handleAddProduct = async () => {
    if (!newProductName.trim()) return;
    setIsGenerating(true);
    
    // AI Magic
    const details = await generateProductDetails(newProductName);
    
    if (details) {
      const newProduct: Product = {
        ...details as any,
        id: `prod_${Date.now()}`,
        name: newProductName,
        imageUrl: `https://picsum.photos/400/300?random=${Date.now()}` // Placeholder
      };
      
      db.addProduct(newProduct);
      setProducts(db.getAllProducts());
      setIsAdding(false);
      setNewProductName('');
      setSelectedProduct(newProduct);
      setActiveTab('catalog');
    } else {
        alert('Failed to generate product details. Please check your API Key or try again.');
    }
    
    setIsGenerating(false);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <HashRouter>
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
          <div className="bg-teal-500 p-2 rounded-lg">
             <PackageIcon />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">IndiFlow</h1>
            <p className="text-xs text-slate-400">FMCG Intelligence</p>
          </div>
        </div>
        
        <nav className="p-4 space-y-2 flex-1">
          <button 
            onClick={() => { setActiveTab('dashboard'); setSelectedProduct(null); }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <span>📊</span>
            <span className="font-medium">Dashboard</span>
          </button>
          <button 
             onClick={() => { setActiveTab('catalog'); }}
             className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'catalog' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <span>📦</span>
            <span className="font-medium">Catalog</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 rounded-lg p-3">
             <p className="text-xs text-slate-400 mb-2">New Product Insight</p>
             <button 
                onClick={() => setIsAdding(true)}
                className="w-full flex items-center justify-center space-x-2 bg-teal-500 hover:bg-teal-600 text-white px-3 py-2 rounded-md transition-colors text-sm font-medium"
             >
                <PlusIcon />
                <span>Add & Generate</span>
             </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 flex-shrink-0">
          <h2 className="text-xl font-semibold text-slate-800">
            {activeTab === 'dashboard' ? 'Market Overview' : selectedProduct ? selectedProduct.name : 'Product Catalog'}
          </h2>
          {activeTab === 'catalog' && !selectedProduct && (
            <div className="relative w-96">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <SearchIcon />
                </div>
                <input 
                    type="text" 
                    placeholder="Search by product, category..."
                    className="pl-10 w-full rounded-full border border-slate-300 py-2 px-4 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
          )}
        </header>

        {/* Content Body */}
        <div className="flex-1 overflow-auto p-8">
            {activeTab === 'dashboard' && <Dashboard products={products} />}
            
            {activeTab === 'catalog' && !selectedProduct && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <div 
                            key={product.id} 
                            onClick={() => setSelectedProduct(product)}
                            className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden flex flex-col"
                        >
                            <div className="h-40 bg-slate-100 overflow-hidden relative">
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-700">
                                    Score: {product.marketDemandScore}
                                </div>
                            </div>
                            <div className="p-4 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="text-xs font-medium text-teal-600 uppercase tracking-wide">{product.category}</p>
                                        <h3 className="font-bold text-slate-800 leading-tight">{product.name}</h3>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">{product.description}</p>
                                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                    <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded">{product.primaryConsumptionRegion}</span>
                                    <span className="text-sm font-bold text-slate-700">{product.priceRange}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'catalog' && selectedProduct && (
                <div className="max-w-6xl mx-auto space-y-6">
                    <button 
                        onClick={() => setSelectedProduct(null)}
                        className="text-sm text-slate-500 hover:text-teal-600 flex items-center space-x-1"
                    >
                        <span>← Back to Catalog</span>
                    </button>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Col: Info */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                <img src={selectedProduct.imageUrl} alt={selectedProduct.name} className="w-full h-56 object-cover" />
                                <div className="p-6">
                                    <span className="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-full mb-3">
                                        {selectedProduct.category}
                                    </span>
                                    <h1 className="text-2xl font-bold text-slate-900 mb-2">{selectedProduct.name}</h1>
                                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                        {selectedProduct.description}
                                    </p>
                                    
                                    <div className="space-y-3">
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-sm text-slate-500">Price Range</span>
                                            <span className="text-sm font-medium text-slate-800">{selectedProduct.priceRange}</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-sm text-slate-500">Annual Growth</span>
                                            <span className="text-sm font-medium text-green-600">+{selectedProduct.annualGrowthRate}%</span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-sm text-slate-500">Primary Market</span>
                                            <span className="text-sm font-medium text-slate-800">{selectedProduct.primaryConsumptionRegion}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-white shadow-lg">
                                <h3 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-1">Market Demand Score</h3>
                                <div className="flex items-end space-x-2">
                                    <span className="text-5xl font-bold">{selectedProduct.marketDemandScore}</span>
                                    <span className="text-xl text-slate-400 mb-1">/ 100</span>
                                </div>
                                <div className="w-full bg-slate-700 h-2 rounded-full mt-4">
                                    <div 
                                        className="bg-teal-400 h-2 rounded-full" 
                                        style={{ width: `${selectedProduct.marketDemandScore}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* Right Col: Supply Chain */}
                        <div className="lg:col-span-2">
                            <SupplyChainVisualizer product={selectedProduct} />
                        </div>
                    </div>
                </div>
            )}
        </div>
      </main>

      {/* Add Product Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Add New Product</h3>
                <p className="text-sm text-slate-500 mb-6">
                    Enter the product name. We will use Gemini AI to generate the full supply chain, sourcing details, and market demographics automatically.
                </p>
                
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Product Name</label>
                <input 
                    type="text" 
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    placeholder="e.g. Kashmiri Saffron, Mysore Sandal Soap"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all mb-6"
                />

                <div className="flex justify-end space-x-3">
                    <button 
                        onClick={() => setIsAdding(false)}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleAddProduct}
                        disabled={isGenerating || !newProductName}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 flex items-center space-x-2"
                    >
                        {isGenerating ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span>Analyzing Supply Chain...</span>
                            </>
                        ) : (
                            <span>Generate & Add</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
    </HashRouter>
  );
}

export default App;