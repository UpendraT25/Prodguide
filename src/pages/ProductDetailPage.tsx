import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { Product, Category } from '../types';
import { 
  ArrowLeft, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Sliders, 
  ShoppingCart, 
  ShieldCheck, 
  Link2, 
  Check, 
  Info,
  ChevronRight,
  PackageCheck
} from 'lucide-react';
import { AffiliateLinkModal } from '../components/AffiliateLinkModal';

interface ProductDetailPageProps {
  products: Product[];
  categories: Category[];
  comparedProductIds: string[];
  onToggleCompare: (product: Product) => void;
  onSaveAffiliateLink: (productId: string, newUrl: string, newRetailer: string) => void;
  onSaveGlobalTag: (tag: string) => void;
  currentGlobalTag: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  products,
  categories,
  comparedProductIds,
  onToggleCompare,
  onSaveAffiliateLink,
  onSaveGlobalTag,
  currentGlobalTag,
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isAffiliateModalOpen, setIsAffiliateModalOpen] = useState(false);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16">
        <div className="rounded-full bg-slate-100 p-4 text-[#526171] mb-4">
          <Info className="h-8 w-8 text-[#0F766E]" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-[#182230]">
          Gadget Not Found
        </h1>
        <p className="text-xs text-[#526171] max-w-sm mt-1 mb-6">
          The requested product may have been moved or updated.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Catalog</span>
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.category);
  const isCompared = comparedProductIds.includes(product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAFAF7] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#526171] overflow-x-auto whitespace-nowrap pb-2">
          <Link to="/" className="hover:text-[#0F766E] transition-colors flex items-center gap-1">
            <span>Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          <Link 
            to="/" 
            onClick={() => {
              // will select category on homepage
            }}
            className="hover:text-[#0F766E] transition-colors"
          >
            {category?.name || 'Everyday Tech'}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          <span className="font-semibold text-[#182230] truncate max-w-xs">
            {product.name}
          </span>
        </nav>

        {/* Back Link */}
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526171] hover:text-[#0F766E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Gadget Catalog</span>
          </button>
        </div>

        {/* Product Review Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: High-Res Visual Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded-lg bg-[#182230]/90 backdrop-blur-xs px-3 py-1 text-xs font-semibold text-white">
                  {category?.name}
                </span>
                <span className="rounded-lg bg-[#CCFBF1] text-[#0F766E] px-2.5 py-1 text-xs font-bold">
                  Verified Spec
                </span>
              </div>
            </div>

            {/* Quick Feature Metric Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3 text-center">
                <span className="text-[10px] uppercase font-semibold text-[#526171] block">
                  Portability
                </span>
                <strong className="text-xs font-bold text-[#182230] mt-0.5 block">
                  {product.portability}
                </strong>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3 text-center">
                <span className="text-[10px] uppercase font-semibold text-[#526171] block">
                  Ease of Use
                </span>
                <strong className="text-xs font-bold text-[#182230] mt-0.5 block">
                  {product.easeOfUse}
                </strong>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-3 text-center">
                <span className="text-[10px] uppercase font-semibold text-[#526171] block">
                  Retailer
                </span>
                <strong className="text-xs font-bold text-[#0F766E] mt-0.5 block">
                  {product.retailer || 'Amazon'}
                </strong>
              </div>
            </div>
          </div>

          {/* Right Column: Buying CTA Card & Key Highlights */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm space-y-5">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-teal-50 text-[#0F766E] border border-teal-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    Editorial Selection
                  </span>
                </div>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#182230] leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm font-medium text-[#0F766E]">
                  {product.tagline}
                </p>
              </div>

              {/* Price & Retailer Box */}
              <div className="rounded-xl bg-[#FAFAF7] p-4 border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase font-semibold text-[#526171] block">
                    Estimated Retail Price
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="font-heading text-3xl font-bold text-[#182230]">
                      {product.currency}{product.samplePrice}
                    </span>
                    <span className="text-xs text-[#526171]">USD</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-1 text-xs font-semibold">
                    <PackageCheck className="h-3.5 w-3.5" />
                    <span>In Stock</span>
                  </span>
                </div>
              </div>

              {/* PRIMARY AFFILIATE PURCHASE BUTTON */}
              <div className="space-y-2.5">
                <a
                  href={product.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0F766E] px-6 py-4 text-sm font-bold text-white shadow-md hover:bg-[#115E59] transition-all transform hover:-translate-y-0.5"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Buy on {product.retailer || 'Amazon'}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                {/* Compare & Edit Affiliate Link Options */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onToggleCompare(product)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      isCompared
                        ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]'
                        : 'border-[#E2E8F0] bg-white text-[#182230] hover:bg-slate-50'
                    }`}
                  >
                    {isCompared ? <Check className="h-3.5 w-3.5" /> : <Sliders className="h-3.5 w-3.5" />}
                    <span>{isCompared ? 'In Comparison' : 'Add to Compare'}</span>
                  </button>

                  <button
                    onClick={() => setIsAffiliateModalOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-teal-100 transition-colors"
                    title="Change this product's affiliate destination link"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>Edit Affiliate Link</span>
                  </button>
                </div>
              </div>

              {/* Affiliate Disclosure Notice */}
              <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#FAFAF7] p-3 text-[11px] text-[#526171] space-y-1">
                <div className="flex items-center gap-1.5 text-[#182230] font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                  <span>Affiliate Transparency</span>
                </div>
                <p className="leading-relaxed">
                  When you purchase through links on ProdGuide, we may earn an affiliate commission at zero additional cost to you. We strictly review practical trade-offs.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Detailed Review Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview / Verdict */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-heading text-xl font-bold text-[#182230]">
                Why It's in the ProdGuide Catalog
              </h2>
              <p className="text-sm text-[#526171] leading-relaxed">
                {product.description}
              </p>
              <div className="rounded-xl bg-[#FAFAF7] p-4 border border-[#E2E8F0] text-xs">
                <span className="font-semibold text-[#182230] block mb-1">Value Assessment:</span>
                <span className="text-[#526171] leading-relaxed">{product.valueAssessment}</span>
              </div>
            </div>

            {/* Practical Guide Cards: Who it Suits & Known Trade-offs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Who It Suits Best</span>
                </div>
                <p className="text-xs sm:text-sm text-[#182230] leading-relaxed">
                  {product.whoItSuits}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
                  <AlertCircle className="h-4 w-4 text-amber-700" />
                  <span>Known Limitations &amp; Trade-Offs</span>
                </div>
                <p className="text-xs sm:text-sm text-[#182230] leading-relaxed">
                  {product.tradeOffs}
                </p>
              </div>

            </div>

            {/* Technical Specifications Table */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#182230]">
                Full Technical Specifications
              </h3>
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
                <table className="w-full text-left text-xs">
                  <tbody>
                    {product.specs.map((spec, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAF7]'}>
                        <td className="w-1/3 py-3 px-4 font-semibold text-[#526171] border-b border-[#E2E8F0]">
                          {spec.label}
                        </td>
                        <td className="w-2/3 py-3 px-4 font-medium text-[#182230] border-b border-[#E2E8F0]">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Compatibility */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-3">
              <h3 className="font-heading text-sm font-bold text-[#182230]">
                Device &amp; Ecosystem Compatibility
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.compatibility.map((c, i) => (
                  <span
                    key={i}
                    className="rounded-lg border border-[#E2E8F0] bg-[#FAFAF7] px-3 py-1.5 text-xs font-medium text-[#182230]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Related Gadgets in Category */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-heading text-base font-bold text-[#182230]">
              More from {category?.name}
            </h3>
            <div className="space-y-3">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group block rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-all hover:border-[#0F766E] hover:shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover border border-[#E2E8F0]"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-heading text-xs font-bold text-[#182230] truncate group-hover:text-[#0F766E]">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-[#526171] line-clamp-1 mt-0.5">
                        {item.tagline}
                      </p>
                      <span className="font-heading text-xs font-bold text-[#182230] mt-1 block">
                        {item.currency}{item.samplePrice}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Affiliate Link Customizer Modal */}
      <AffiliateLinkModal
        product={product}
        isOpen={isAffiliateModalOpen}
        onClose={() => setIsAffiliateModalOpen(false)}
        onSaveAffiliateLink={onSaveAffiliateLink}
        onSaveGlobalTag={onSaveGlobalTag}
        currentGlobalTag={currentGlobalTag}
      />
    </div>
  );
};
