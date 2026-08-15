"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Store, SlidersHorizontal, Sparkles } from "lucide-react";
import { searchVendors, type VendorFilters, type VendorListResult } from "@/lib/marketplace/vendorService";
import { VENDOR_CATEGORIES, getCategoryName, type VendorCategory, type VendorDocument } from "@/firebase/schema";
import { VendorCard } from "@/components/marketplace/VendorCard";

type DemoService = {
  id: string;
  businessName: string;
  category: VendorCategory;
  coverURL: string;
  logoURL: string;
  about: string;
  city: string;
  district: string;
  state: string;
  address: string;
  startingPrice: number;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  status: "approved";
  verificationStatus: "unverified";
  contactVisibility: "everyone";
  ownerUid: string;
  ownerName: string;
  email: string;
  phone: string;
  location: null;
  createdAt: unknown;
  updatedAt: unknown;
};

const DEMO_SERVICES: DemoService[] = [
  { id: "demo-catering", businessName: "WedBridge Demo Catering", category: "catering", coverURL: "/services/catering.svg", logoURL: "", about: "Traditional South Indian wedding catering with vegetarian and non-vegetarian banquet options.", city: "Chennai", district: "Chennai", state: "Tamil Nadu", address: "Chennai", startingPrice: 35000, experienceYears: 0, rating: 4.8, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-photography", businessName: "WedBridge Demo Photography", category: "photographers", coverURL: "/services/photography.svg", logoURL: "", about: "Professional wedding photography capturing every precious moment of your special day.", city: "Madurai", district: "Madurai", state: "Tamil Nadu", address: "Madurai", startingPrice: 28000, experienceYears: 0, rating: 4.9, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-videography", businessName: "WedBridge Demo Videography", category: "videographers", coverURL: "/services/videography.svg", logoURL: "", about: "Cinematic wedding videography with highlight reels and full ceremony coverage.", city: "Coimbatore", district: "Coimbatore", state: "Tamil Nadu", address: "Coimbatore", startingPrice: 32000, experienceYears: 0, rating: 4.7, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-decoration", businessName: "WedBridge Demo Wedding Decoration", category: "decorators", coverURL: "/services/decoration.svg", logoURL: "", about: "Elegant floral and stage decoration for wedding venues, mandapam, and reception halls.", city: "Trichy", district: "Trichy", state: "Tamil Nadu", address: "Trichy", startingPrice: 22000, experienceYears: 0, rating: 4.8, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-makeup", businessName: "WedBridge Demo Makeup & Beauty", category: "makeup_artists", coverURL: "/services/makeup.svg", logoURL: "", about: "Professional bridal makeup and beauty services for your wedding day look.", city: "Chennai", district: "Chennai", state: "Tamil Nadu", address: "Chennai", startingPrice: 15000, experienceYears: 0, rating: 4.9, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-bridal-wear", businessName: "WedBridge Demo Bridal Wear", category: "bridal_wear", coverURL: "/services/bridal-wear.svg", logoURL: "", about: "Exquisite bridal sarees, lehengas, and wedding outfits for the bride and family.", city: "Salem", district: "Salem", state: "Tamil Nadu", address: "Salem", startingPrice: 18000, experienceYears: 0, rating: 4.7, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-wedding-hall", businessName: "WedBridge Demo Wedding Hall", category: "marriage_halls", coverURL: "/services/wedding-hall.svg", logoURL: "", about: "Spacious marriage hall with modern amenities for weddings and receptions.", city: "Chennai", district: "Chennai", state: "Tamil Nadu", address: "Chennai", startingPrice: 50000, experienceYears: 0, rating: 4.6, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
  { id: "demo-dj", businessName: "WedBridge Demo DJ / Music", category: "music_dj", coverURL: "/services/dj.svg", logoURL: "", about: "Professional wedding DJ services with curated playlists and live sound systems.", city: "Madurai", district: "Madurai", state: "Tamil Nadu", address: "Madurai", startingPrice: 25000, experienceYears: 0, rating: 4.8, reviewCount: 0, featured: false, status: "approved", verificationStatus: "unverified", contactVisibility: "everyone", ownerUid: "demo", ownerName: "WedBridge Demo", email: "", phone: "", location: null, createdAt: null, updatedAt: null },
];

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  const rawCategory = params?.category ?? "all";
  const matchedCategory = VENDOR_CATEGORIES.find((c) => c.id === rawCategory.toLowerCase())?.id ?? "all";
  const category = matchedCategory as VendorCategory | "all";
  const [vendors, setVendors] = useState<VendorDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<VendorFilters>({});
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    const f: VendorFilters = category === "all" ? { ...filters } : { ...filters, category: category as VendorCategory };
    searchVendors(f).then((res: VendorListResult) => { setVendors(res.vendors); setLoading(false); }).catch(() => setLoading(false));
  }, [category, filters]);

  const title = category === "all" ? "All Wedding Services" : getCategoryName(category as VendorCategory);
  const demoForCategory = category === "all" ? DEMO_SERVICES : DEMO_SERVICES.filter((d) => d.category === category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary-100 px-3 py-1 text-xs font-semibold text-secondary-800"><Store className="h-3.5 w-3.5" />{VENDOR_CATEGORIES.length} Categories</span>
          <h1 className="heading-md mt-3">{title}</h1>
        </div>
        <button type="button" onClick={() => setShowFilters((s) => !s)} className="btn-outline text-sm"><SlidersHorizontal className="h-4 w-4" />Filters</button>
      </div>

      {showFilters && (
        <div className="mt-4 grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-primary-100 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className="label">City</label><input className="input" value={filters.city ?? ""} onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value || undefined }))} placeholder="e.g. Chennai" /></div>
          <div><label className="label">Min Rating</label><select className="input" value={filters.minRating ?? ""} onChange={(e) => setFilters((f) => ({ ...f, minRating: e.target.value ? Number(e.target.value) : undefined }))}><option value="">Any</option><option value="3">3+</option><option value="4">4+</option><option value="4.5">4.5+</option></select></div>
          <div><label className="label">Max Price</label><input type="number" className="input" value={filters.maxPrice ?? ""} onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value ? Number(e.target.value) : undefined }))} placeholder="₹" /></div>
          <div className="flex items-end gap-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={filters.verifiedOnly ?? false} onChange={(e) => setFilters((f) => ({ ...f, verifiedOnly: e.target.checked || undefined }))} />Verified only</label></div>
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-80 w-full rounded-2xl" />)}</div>
      ) : (
        <>
          {vendors.length > 0 && (
            <div className="mt-8">
              <h2 className="heading-sm mb-4">Verified Vendors</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{vendors.map((v) => <VendorCard key={v.id} vendor={v} />)}</div>
            </div>
          )}

          {demoForCategory.length > 0 && (
            <div className="mt-8">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-secondary-500" />
                <h2 className="heading-sm">Sample Service Listings</h2>
              </div>
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                These are sample demo listings for illustration. Contact WedBridge directly to book or list your service.
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {demoForCategory.map((d) => <VendorCard key={d.id} vendor={d as unknown as VendorDocument} />)}
              </div>
            </div>
          )}

          {vendors.length === 0 && demoForCategory.length === 0 && (
            <div className="mt-12 rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-primary-100">
              <Store className="mx-auto h-10 w-10 text-primary-300" />
              <p className="mt-3 font-medium text-primary-900">No services found in this category.</p>
              <p className="text-sm text-gray-500">Try a different category or check back soon.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
