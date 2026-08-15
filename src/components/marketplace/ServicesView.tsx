"use client";
import { useEffect, useState, memo } from "react";
import { Search, Star, MapPin, Phone, Sparkles } from "lucide-react";
import { VENDOR_CATEGORIES, type VendorCategory, type VendorDocument } from "@/firebase/schema";
import { getApprovedVendors } from "@/lib/marketplace/vendorService";

const CONTACT_PHONE = "6383109341";
const CONTACT_PHONE_TEL = "+916383109341";

type DemoService = {
  id: string;
  name: string;
  category: VendorCategory;
  categoryLabel: string;
  city: string;
  about: string;
  image: string;
  rating: number;
  startingPrice: number;
};

const DEMO_SERVICES: DemoService[] = [
  { id: "demo-catering", name: "WedBridge Demo Catering", category: "catering", categoryLabel: "Catering", city: "Chennai", about: "Traditional South Indian wedding catering with vegetarian and non-vegetarian banquet options.", image: "/services/catering.svg", rating: 4.8, startingPrice: 35000 },
  { id: "demo-photography", name: "WedBridge Demo Photography", category: "photographers", categoryLabel: "Photography", city: "Madurai", about: "Professional wedding photography capturing every precious moment of your special day.", image: "/services/photography.svg", rating: 4.9, startingPrice: 28000 },
  { id: "demo-videography", name: "WedBridge Demo Videography", category: "videographers", categoryLabel: "Videography", city: "Coimbatore", about: "Cinematic wedding videography with highlight reels and full ceremony coverage.", image: "/services/videography.svg", rating: 4.7, startingPrice: 32000 },
  { id: "demo-decoration", name: "WedBridge Demo Wedding Decoration", category: "decorators", categoryLabel: "Wedding Decoration", city: "Trichy", about: "Elegant floral and stage decoration for wedding venues, mandapam, and reception halls.", image: "/services/decoration.svg", rating: 4.8, startingPrice: 22000 },
  { id: "demo-makeup", name: "WedBridge Demo Makeup & Beauty", category: "makeup_artists", categoryLabel: "Makeup & Beauty", city: "Chennai", about: "Professional bridal makeup and beauty services for your wedding day look.", image: "/services/makeup.svg", rating: 4.9, startingPrice: 15000 },
  { id: "demo-bridal-wear", name: "WedBridge Demo Bridal Wear", category: "bridal_wear", categoryLabel: "Bridal Wear", city: "Salem", about: "Exquisite bridal sarees, lehengas, and wedding outfits for the bride and family.", image: "/services/bridal-wear.svg", rating: 4.7, startingPrice: 18000 },
  { id: "demo-wedding-hall", name: "WedBridge Demo Wedding Hall", category: "marriage_halls", categoryLabel: "Wedding Hall", city: "Chennai", about: "Spacious marriage hall with modern amenities for weddings and receptions.", image: "/services/wedding-hall.svg", rating: 4.6, startingPrice: 50000 },
  { id: "demo-dj", name: "WedBridge Demo DJ / Music", category: "music_dj", categoryLabel: "Music / DJ", city: "Madurai", about: "Professional wedding DJ services with curated playlists and live sound systems.", image: "/services/dj.svg", rating: 4.8, startingPrice: 25000 },
];

export function ServicesView() {
  const [vendors, setVendors] = useState<VendorDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState<string>("all");

  useEffect(() => {
    getApprovedVendors(100)
      .then((v) => { setVendors(v); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, []);

  const realFiltered = vendors.filter((v) => {
    const q = search.toLowerCase();
    const matchQ = !q || v.businessName?.toLowerCase().includes(q) || v.city?.toLowerCase().includes(q);
    const matchC = cat === "all" || v.category === cat;
    return matchQ && matchC;
  });

  const demoFiltered = DEMO_SERVICES.filter((v) => {
    const q = search.toLowerCase();
    const matchQ = !q || v.name.toLowerCase().includes(q) || v.city.toLowerCase().includes(q);
    const matchC = cat === "all" || v.category === cat;
    return matchQ && matchC;
  });

  const showReal = realFiltered.length > 0;
  const showDemo = demoFiltered.length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="heading-md">Wedding Services</h1>
        <p className="text-lead mt-1 text-sm">Find and book trusted wedding vendors</p>
      </div>
      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input className="input pl-10" placeholder="Search services…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input max-w-[200px]" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">All Categories</option>
          {VENDOR_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton h-80 w-full rounded-2xl" />)}
        </div>
      ) : (
        <>
          {showReal && (
            <div className="mb-8">
              <h2 className="heading-sm mb-4">Verified Vendors</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {realFiltered.map((v) => <VendorCard key={v.id} vendor={v} />)}
              </div>
            </div>
          )}

          {showDemo && (
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-secondary-500" />
                <h2 className="heading-sm">Sample Service Listings</h2>
              </div>
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                These are sample demo listings for illustration. Contact WedBridge directly to book or list your service.
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {demoFiltered.map((s) => <DemoServiceCard key={s.id} service={s} />)}
              </div>
            </div>
          )}

          {!showReal && !showDemo && (
            <div className="mt-12 rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-primary-100">
              <p className="font-medium text-primary-900">No services found matching your search.</p>
              <p className="text-sm text-gray-500">Try adjusting your filters.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

const VendorCard = memo(function VendorCard({ vendor }: { vendor: VendorDocument }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-primary-100 transition hover:shadow-md">
      <a href={`/vendor/${vendor.id}`} className="relative block aspect-[16/10] overflow-hidden bg-primary-100">
        {vendor.coverURL ? (
          <img src={vendor.coverURL} alt={vendor.businessName} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-primary-300"><Sparkles className="h-10 w-10" /></div>
        )}
      </a>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="truncate font-display text-base font-semibold text-primary-900">{vendor.businessName}</h3>
        <p className="text-xs text-gray-500">{VENDOR_CATEGORIES.find((c) => c.id === vendor.category)?.name ?? vendor.category}</p>
        {vendor.about && <p className="mt-2 line-clamp-2 text-sm text-gray-500">{vendor.about}</p>}
        <p className="mt-2 flex items-center gap-1 text-xs text-gray-500"><MapPin className="h-3.5 w-3.5" />{vendor.city}, Tamil Nadu</p>
        <div className="mt-2 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 text-secondary-500" fill="currentColor" />
          <span className="text-xs font-medium text-gray-900/70">{(vendor.rating ?? 0) > 0 ? (vendor.rating ?? 0).toFixed(1) : "New"}</span>
        </div>
        <p className="mt-2 text-sm font-semibold text-primary-900">₹{(vendor.startingPrice ?? 0).toLocaleString("en-IN")}<span className="text-xs font-normal text-gray-500"> onwards</span></p>
        <a href={`tel:${CONTACT_PHONE_TEL}`} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700">
          <Phone className="h-4 w-4" />Contact Us — {CONTACT_PHONE}
        </a>
      </div>
    </div>
  );
});

function DemoServiceCard({ service }: { service: DemoService }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-primary-100 transition hover:shadow-md">
      <div className="relative block aspect-[16/10] overflow-hidden bg-primary-100">
        <img src={service.image} alt={service.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
        <span className="absolute left-3 top-3 rounded-full bg-secondary-500 px-2.5 py-0.5 text-xs font-bold text-white">Demo</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="truncate font-display text-base font-semibold text-primary-900">{service.name}</h3>
        <p className="text-xs text-gray-500">{service.categoryLabel}</p>
        <p className="mt-2 line-clamp-2 text-sm text-gray-500">{service.about}</p>
        <p className="mt-2 flex items-center gap-1 text-xs text-gray-500"><MapPin className="h-3.5 w-3.5" />{service.city}, Tamil Nadu</p>
        <div className="mt-2 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 text-secondary-500" fill="currentColor" />
          <span className="text-xs font-medium text-gray-900/70">{service.rating.toFixed(1)}</span>
        </div>
        <p className="mt-2 text-sm font-semibold text-primary-900">₹{service.startingPrice.toLocaleString("en-IN")}<span className="text-xs font-normal text-gray-500"> onwards</span></p>
        <a href={`tel:${CONTACT_PHONE_TEL}`} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700">
          <Phone className="h-4 w-4" />Contact Us — {CONTACT_PHONE}
        </a>
      </div>
    </div>
  );
}
