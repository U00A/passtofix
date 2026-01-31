'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { formatPrice } from '@/lib/utils';
import { 
  Loader2, X, Plus, Package, Truck, MapPin, 
  Smartphone, Laptop, Home, Gamepad2, Zap, Wrench, Headphones, type LucideIcon 
} from 'lucide-react';
import FileUpload from '@/components/ui/FileUpload';
import { InventorySection } from '@/components/marketplace/InventorySection';

interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string | null;
}

// ... inside component ...

  const iconMap: Record<string, LucideIcon> = {
    'mobile-devices': Smartphone,
    'computers': Laptop,
    'home-appliances': Home, // WashingMachine doesn't exist in all sets, Home is safer or refrigerator
    'entertainment': Gamepad2,
    'power-charging': Zap,
    'tools': Wrench,
    'audio': Headphones,
    'other': Package
  };



interface NewListingFormProps {
  categories: Category[];
  wilayas: { id: number; name: string }[];
}

export default function NewListingForm({ categories, wilayas }: NewListingFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    condition: '',
    price: '',
    negotiable: true,
    description: '',
    brand: '',
    modelNumber: '',
    wilayaId: '',
    commune: '',
    localPickup: true,
    shippingAvailable: false,
    shippingCost: '',
    images: [] as string[],
    // Inventory
    sku: '',
    barcode: '',
    stockQuantity: 1,
    lowStockThreshold: 5,
    trackInventory: false,
    stockStatus: 'in_stock',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { data: session } = useSession();
  const [uploadKey, setUploadKey] = useState(0); // To reset FileUpload

  // Load draft
  useEffect(() => {
    async function loadDraft() {
        if (!session?.user) return;
        try {
            const res = await fetch('/api/drafts?type=LISTING');
            if (res.ok) {
                const draft = await res.json();
                if (draft?.content) {
                    const data = JSON.parse(draft.content);
                    if (data.price) data.price = String(data.price);
                    // Ensure inventory numbers are numbers
                    if (data.stockQuantity) data.stockQuantity = Number(data.stockQuantity);
                    if (data.lowStockThreshold) data.lowStockThreshold = Number(data.lowStockThreshold);
                    setFormData(prev => ({ ...prev, ...data }));
                }
            }
        } catch {
            console.error("Failed to load draft");
        }
    }
    loadDraft();
  }, [session]);

  // Auto-save
  useEffect(() => {
      if (!session?.user) return;
      const timeoutId = setTimeout(async () => {
          if (!formData.title) return;
          try {
              await fetch('/api/drafts', {
                  method: 'POST',
                  body: JSON.stringify({
                      type: 'LISTING',
                      content: JSON.stringify(formData)
                  })
              });
          } catch {
              console.error("Failed to save draft");
          }
      }, 2000);
      return () => clearTimeout(timeoutId);
  }, [formData, session]);

  const conditions = [
    { value: 'NEW', label: 'New', description: 'Brand new, sealed or unused' },
    { value: 'LIKE_NEW', label: 'Like New', description: 'Used briefly, no visible wear' },
    { value: 'GOOD', label: 'Good', description: 'Some use but works perfectly' },
    { value: 'FAIR', label: 'Fair', description: 'Shows wear but fully functional' },
    { value: 'FOR_PARTS', label: 'For Parts', description: 'Not working, for parts only' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    // Handle checkbox separately
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const selectCategory = (categoryId: string) => {
    setFormData(prev => ({ ...prev, categoryId }));
    if (errors.categoryId) setErrors(prev => ({ ...prev, categoryId: '' }));
  };

  const selectCondition = (conditionValue: string) => {
    setFormData(prev => ({ ...prev, condition: conditionValue }));
    if (errors.condition) setErrors(prev => ({ ...prev, condition: '' }));
  };

  const handleFileSelect = (url: string) => {
    if (formData.images.length >= 50) {
        alert("Maximum 50 images allowed");
        return;
    }
    setFormData(prev => ({
        ...prev,
        images: [...prev.images, url]
    }));
    // Reset FileUpload component for next upload
    setUploadKey(prev => prev + 1);
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.categoryId) newErrors.categoryId = 'Please select a category';
    if (!formData.condition) newErrors.condition = 'Please select condition';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Enter a valid price';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.wilayaId) newErrors.wilayaId = 'Please select your wilaya';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        negotiable: formData.negotiable,
        condition: formData.condition,
        categoryId: formData.categoryId,
        brand: formData.brand || undefined,
        modelNumber: formData.modelNumber || undefined,
        wilayaId: Number(formData.wilayaId),
        localPickup: formData.localPickup,
        shippingAvailable: formData.shippingAvailable,
        shippingCost: formData.shippingCost ? Number(formData.shippingCost) : undefined,
        images: formData.images,
        // Inventory
        sku: formData.sku || null,
        barcode: formData.barcode || null,
        stockQuantity: Number(formData.stockQuantity),
        lowStockThreshold: Number(formData.lowStockThreshold),
        trackInventory: formData.trackInventory,
        stockStatus: formData.stockStatus,
      };

      const res = await fetch('/api/marketplace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create listing');
      }

      router.push('/marketplace?created=true');
      router.refresh();
      
    } catch (error) {
      console.error('Submission error:', error);
      alert(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card/50 backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-8 border-b border-border bg-gradient-to-r from-primary/10 to-transparent">
        <h1 className="text-2xl font-bold text-foreground mb-2">Create Listing</h1>
        <p className="text-sm text-muted-foreground">
          Sell your parts, tools, or equipment to the community
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-10">
        {/* Title */}
        <div className="space-y-4">
          <label htmlFor="title" className="block text-sm font-semibold text-foreground">
            Title <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            className={`w-full px-0 py-3 text-lg bg-transparent border-b border-border focus:border-primary transition-colors outline-none placeholder:text-muted-foreground/50 ${errors.title ? 'border-destructive' : ''}`}
            placeholder="e.g., iPhone 13 Pro Original OLED Screen"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <p className="text-xs text-destructive font-medium">{errors.title}</p>}
        </div>

        {/* Category */}
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-foreground">
            Category <span className="text-destructive">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const IconComponent = iconMap[cat.slug] || Package;
              return (
              <button
                key={cat.id}
                type="button"
                className={`flex flex-col items-center gap-3 p-4 rounded-xl border transition-all duration-200 group ${
                  formData.categoryId === cat.id 
                    ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(var(--primary),0.2)]' 
                    : 'border-border bg-secondary/30 hover:bg-secondary hover:border-border'
                }`}
                onClick={() => selectCategory(cat.id)}
              >
                <span className={`text-2xl transition-transform group-hover:scale-110 duration-200 ${formData.categoryId === cat.id ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`}>
                   <IconComponent size={32} strokeWidth={1.5} />
                </span>
                <span className="text-sm font-medium text-foreground">{cat.name}</span>
              </button>
            )})}
          </div>
          {errors.categoryId && <p className="text-xs text-destructive font-medium">{errors.categoryId}</p>}
        </div>

        {/* Condition */}
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-foreground">
            Condition <span className="text-destructive">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {conditions.map((cond) => (
              <button
                key={cond.value}
                type="button"
                className={`flex flex-col gap-1 p-4 rounded-lg border text-left transition-all ${
                    formData.condition === cond.value 
                        ? 'border-primary bg-primary/10' 
                        : 'border-border bg-secondary/30 hover:bg-secondary hover:border-border'
                }`}
                onClick={() => selectCondition(cond.value)}
              >
                <span className="text-sm font-semibold text-foreground">{cond.label}</span>
                <span className="text-xs text-muted-foreground">{cond.description}</span>
              </button>
            ))}
          </div>
          {errors.condition && <p className="text-xs text-destructive font-medium">{errors.condition}</p>}
        </div>

        {/* Price & Options */}
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-4">
            <label htmlFor="price" className="block text-sm font-semibold text-foreground">
              Price (DA) <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                id="price"
                name="price"
                className={`w-full px-4 py-3 bg-background/50 border border-border rounded-xl focus:border-primary/50 focus:bg-background transition-all outline-none text-foreground ${errors.price ? 'border-destructive' : ''}`}
                placeholder="0"
                min="0"
                value={formData.price}
                onChange={handleChange}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground pointer-events-none">DA</span>
            </div>
            {errors.price && <p className="text-xs text-destructive font-medium">{errors.price}</p>}
            {formData.price && Number(formData.price) > 0 && (
              <p className="text-lg font-bold text-primary pl-1">{formatPrice(Number(formData.price))}</p>
            )}
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-semibold text-foreground">Options</label>
            <label className="flex items-center gap-3 p-3 bg-background/50 border border-border rounded-xl cursor-pointer hover:bg-background transition-all h-[52px]">
              <input
                type="checkbox"
                name="negotiable"
                checked={formData.negotiable}
                onChange={handleChange}
                className="w-5 h-5 accent-primary rounded"
              />
              <span className="text-sm font-medium text-foreground">Price is negotiable</span>
            </label>
          </div>
        </div>

        {/* Brand & Model */}
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-4">
            <label htmlFor="brand" className="block text-sm font-semibold text-foreground">Brand</label>
            <input
              type="text"
              id="brand"
              name="brand"
              className="w-full px-4 py-3 bg-background/50 border border-border rounded-xl focus:border-primary/50 focus:bg-background transition-all outline-none text-foreground"
              placeholder="e.g., Apple"
              value={formData.brand}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-4">
            <label htmlFor="modelNumber" className="block text-sm font-semibold text-foreground">Model / Part Number</label>
            <input
              type="text"
              id="modelNumber"
              name="modelNumber"
              className="w-full px-4 py-3 bg-background/50 border border-border rounded-xl focus:border-primary/50 focus:bg-background transition-all outline-none text-foreground"
              placeholder="e.g., A2639"
              value={formData.modelNumber}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <label htmlFor="description" className="block text-sm font-semibold text-foreground">
            Description <span className="text-destructive">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            className={`w-full px-4 py-4 bg-background/50 border border-border rounded-xl min-h-[160px] resize-y focus:border-primary/50 focus:bg-background transition-all outline-none placeholder:text-muted-foreground/40 text-foreground ${errors.description ? 'border-destructive' : ''}`}
            placeholder="Describe your item in detail..."
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && <p className="text-xs text-destructive font-medium">{errors.description}</p>}
        </div>

        {/* Images */}
        <div className="space-y-4">
           <label className="block text-sm font-semibold text-foreground">
              Photos <span className="text-muted-foreground font-normal ml-2">(Max 50)</span>
           </label>

           {/* Add New Image Area */}
           <div className="mb-6">
                <FileUpload 
                    key={uploadKey}
                    folder="marketplace"
                    onFileSelect={handleFileSelect}
                />
           </div>

           {/* Preview Grid */}
           {formData.images.length > 0 && (
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-xl border border-border">
                   {formData.images.map((url, idx) => (
                       <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-border group bg-muted">
                           {/* eslint-disable-next-line @next/next/no-img-element */}
                           <img src={url} alt={`Product ${idx}`} className="w-full h-full object-contain" />
                           <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                               <button 
                                   type="button" 
                                   className="p-2 bg-destructive text-white rounded-full hover:scale-110 transition-transform"
                                   onClick={() => removeImage(idx)}
                               >
                                   <X size={16} />
                               </button>
                           </div>
                           {idx === 0 && (
                               <div className="absolute bottom-0 inset-x-0 bg-primary/90 text-primary-foreground text-[10px] font-bold text-center py-1">
                                   COVER
                               </div>
                           )}
                       </div>
                   ))}
               </div>
           )}
        </div>

        {/* Inventory */}
        <InventorySection
          sku={formData.sku}
          barcode={formData.barcode}
          stockQuantity={formData.stockQuantity}
          lowStockThreshold={formData.lowStockThreshold}
          stockStatus={formData.stockStatus}
          trackInventory={formData.trackInventory}
          userTier={(session?.user as any)?.subscriptionTier || 'FREE'}
          onChange={(values) => setFormData(prev => ({ 
            ...prev, 
            ...values,
            sku: values.sku === null ? '' : (values.sku ?? prev.sku),
            barcode: values.barcode === null ? '' : (values.barcode ?? prev.barcode),
            stockQuantity: values.stockQuantity ?? prev.stockQuantity,
            lowStockThreshold: values.lowStockThreshold ?? prev.lowStockThreshold,
          }))}
        />

        {/* Location */}
        <div className="grid gap-8 sm:grid-cols-2">
            <div className="space-y-4">
                <label htmlFor="wilayaId" className="block text-sm font-semibold text-foreground">
                    Wilaya <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <select
                        id="wilayaId"
                        name="wilayaId"
                        className={`w-full pl-12 pr-4 py-3 bg-background/50 border border-border rounded-xl appearance-none cursor-pointer focus:border-primary/50 focus:bg-background transition-all outline-none text-foreground ${errors.wilayaId ? 'border-destructive' : ''}`}
                        value={formData.wilayaId}
                        onChange={handleChange}
                    >
                        <option value="" className="bg-background text-foreground">Select wilaya</option>
                        {wilayas.map((w) => (
                            <option key={w.id} value={w.id} className="bg-background text-foreground">{w.id} - {w.name}</option>
                        ))}
                    </select>
                </div>
                {errors.wilayaId && <p className="text-xs text-destructive font-medium">{errors.wilayaId}</p>}
            </div>
            <div className="space-y-4">
                <label htmlFor="commune" className="block text-sm font-semibold text-foreground">Commune</label>
                <input
                    type="text"
                    id="commune"
                    name="commune"
                    className="w-full px-4 py-3 bg-background/50 border border-border rounded-xl focus:border-primary/50 focus:bg-background transition-all outline-none text-foreground"
                    placeholder="Enter commune"
                    value={formData.commune}
                    onChange={handleChange}
                />
            </div>
        </div>

        {/* Delivery Options */}
        <div className="space-y-4">
            <label className="block text-sm font-semibold text-foreground">Delivery Options</label>
            <div className="grid sm:grid-cols-2 gap-4">
                 <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                     formData.localPickup 
                         ? 'border-primary bg-primary/10' 
                         : 'border-border bg-secondary/30 hover:bg-secondary hover:border-border'
                 }`}>
                     <div className={`p-2 rounded-full ${formData.localPickup ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                         <Package size={20} />
                     </div>
                     <div className="flex-1">
                         <div className="flex items-center justify-between mb-1">
                             <span className="font-semibold text-foreground">Local Pickup</span>
                             <input
                                 type="checkbox"
                                 name="localPickup"
                                 checked={formData.localPickup}
                                 onChange={handleChange}
                                 className="w-5 h-5 accent-primary rounded"
                             />
                         </div>
                         <p className="text-xs text-muted-foreground">Buyer comes to you</p>
                     </div>
                 </label>

                 <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                     formData.shippingAvailable 
                         ? 'border-primary bg-primary/10' 
                         : 'border-border bg-secondary/30 hover:bg-secondary hover:border-border'
                 }`}>
                     <div className={`p-2 rounded-full ${formData.shippingAvailable ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                         <Truck size={20} />
                     </div>
                     <div className="flex-1">
                         <div className="flex items-center justify-between mb-1">
                             <span className="font-semibold text-foreground">Shipping</span>
                             <input
                                 type="checkbox"
                                 name="shippingAvailable"
                                 checked={formData.shippingAvailable}
                                 onChange={handleChange}
                                 className="w-5 h-5 accent-primary rounded"
                             />
                         </div>
                         <p className="text-xs text-muted-foreground">You send to buyer</p>
                     </div>
                 </label>
            </div>

            {formData.shippingAvailable && (
                <div className="mt-4 p-4 bg-muted/30 border border-border rounded-xl animate-in fade-in slide-in-from-top-2">
                    <label htmlFor="shippingCost" className="block text-sm font-medium text-foreground mb-2">Shipping Cost (DA)</label>
                    <input
                        type="number"
                        id="shippingCost"
                        name="shippingCost"
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-primary outline-none text-foreground"
                        placeholder="e.g., 800"
                        value={formData.shippingCost}
                        onChange={handleChange}
                    />
                </div>
            )}
        </div>

        {/* Actions */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-end gap-4 border-t border-border">
             <Link href="/marketplace" className="px-6 py-3 rounded-xl text-sm font-medium text-foreground hover:bg-secondary transition-colors w-full sm:w-auto text-center">
                 Cancel
             </Link>
             <button 
                type="submit" 
                className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all shadow-[0_4px_20px_rgba(var(--primary),0.3)] hover:shadow-[0_4px_25px_rgba(var(--primary),0.4)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto flex items-center justify-center gap-2"
                disabled={isSubmitting}
            >
                 {isSubmitting ? (
                     <>
                        <Loader2 className="animate-spin" size={20} />
                        Creating...
                     </>
                 ) : (
                     <>
                        <Plus size={20} />
                        Create Listing
                     </>
                 )}
             </button>
        </div>
      </form>
    </div>
  );
}
