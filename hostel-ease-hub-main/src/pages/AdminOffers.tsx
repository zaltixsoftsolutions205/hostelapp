import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function generateCouponCode(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

const OffersPage = () => {
  const navigate = useNavigate();

  const [offerName, setOfferName] = useState('');
  const [discount, setDiscount] = useState('');
  const [couponCode, setCouponCode] = useState(generateCouponCode());
  const [offers, setOffers] = useState<
    { name: string; discount: string; coupon: string }[]
  >([]);

  const handleGenerateCode = () => {
    setCouponCode(generateCouponCode());
  };

  const handleAddOffer = () => {
    if (!offerName.trim() || !discount.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Offer name and discount cannot be empty.',
        variant: 'destructive',
      });
      return;
    }
    const newOffer = { name: offerName.trim(), discount: discount.trim(), coupon: couponCode };
    setOffers((prev) => [...prev, newOffer]);
    setOfferName('');
    setDiscount('');
    setCouponCode(generateCouponCode());
    toast({
      title: 'Offer Created',
      description: `Offer ${newOffer.name} with coupon ${newOffer.coupon} was added.`,
      variant: 'success',
    });
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({ title: 'Copied', description: `Coupon code ${code} copied to clipboard.` });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center space-x-3">
              <Button
                onClick={() => navigate("/admin-dashboard")}
                variant="outline"
                size="sm"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Manage Offers
                </h1>
                <p className="text-sm text-slate-600">
                  Create and manage promotional offers
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="container mx-auto px-4 sm:px-6 py-8 max-w-4xl">
        {/* Offer Creation Form */}
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="offerName" className="block mb-1 font-semibold text-slate-700">
                Offer Name
              </label>
              <Input
                id="offerName"
                value={offerName}
                placeholder="Summer Sale 2025"
                onChange={(e) => setOfferName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="discount" className="block mb-1 font-semibold text-slate-700">
                Discount (e.g. 10%, 500₹)
              </label>
              <Input
                id="discount"
                value={discount}
                placeholder="10% or 500₹"
                onChange={(e) => setDiscount(e.target.value)}
              />
            </div>

            <div className="flex items-center space-x-3">
              <div>
                <label className="block mb-1 font-semibold text-slate-700">Coupon Code</label>
                <Input value={couponCode} readOnly />
              </div>
              <Button onClick={handleGenerateCode} variant="outline" size="sm" className="h-10 mt-6">
                Generate
              </Button>
            </div>

            <Button onClick={handleAddOffer} className="mt-6" size="md" variant="default" fullWidth>
              Create Offer
            </Button>
          </CardContent>
        </Card>

        {/* Existing Offers List */}
        <section>
          <h2 className="text-2xl font-semibold text-slate-800 mb-4">Existing Offers</h2>
          {offers.length === 0 ? (
            <p className="text-slate-600">No offers created yet.</p>
          ) : (
            <div className="space-y-4">
              {offers.map(({ name, discount, coupon }, i) => (
                <Card
                  key={i}
                  className="p-6 flex justify-between items-center shadow-lg border-0 cursor-pointer"
                  onClick={() => handleCopyCoupon(coupon)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleCopyCoupon(coupon);
                    }
                  }}
                >
                  <div>
                    <p className="font-semibold text-lg text-slate-800">{name}</p>
                    <p className="text-sm text-slate-600 mb-1">Discount: {discount}</p>
                    <Badge variant="secondary" className="cursor-pointer select-none">
                      Coupon: {coupon} (Click to copy)
                    </Badge>
                  </div>
                  <Button size="sm" variant="outline" onClick={(e) => {
                    e.stopPropagation();
                    handleCopyCoupon(coupon);
                  }}>
                    Copy
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default OffersPage;
