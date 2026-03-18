import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourseById } from "@/data/mockCourses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CreditCard, Smartphone, CheckCircle, Shield, Lock } from "lucide-react";
import { motion } from "framer-motion";

interface PaymentProps {
  onEnroll: (courseId: string, isFree: boolean) => void;
}

const Payment = ({ onEnroll }: PaymentProps) => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const course = getCourseById(courseId || "");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  if (!course) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Course not found.</div>;
  }

  const finalPrice = Math.max(0, course.price - discount);

  const applyCoupon = () => {
    if (coupon.toLowerCase() === "vim2802") {
      setDiscount(course.price);
      setCouponApplied(true);
      toast.success("Coupon applied! Price is now ₹0 🎉");
    } else {
      toast.error("Invalid coupon code.");
    }
  };

  const handlePayment = () => {
    onEnroll(course.id, finalPrice === 0);
    toast.success("Payment successful! Course enrolled.");
    navigate(`/course/${course.id}`);
  };

  const methods = [
    { id: "upi", label: "UPI", icon: Smartphone },
    { id: "credit", label: "Credit Card", icon: CreditCard },
    { id: "debit", label: "Debit Card", icon: CreditCard },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center mb-8">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">Complete Payment</h1>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{course.title}</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 mb-6">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Course Price</span>
            <span className="text-foreground font-medium">₹{course.price}</span>
          </div>
          {couponApplied && (
            <div className="flex justify-between items-center mt-2 text-success text-sm">
              <span>Coupon Discount</span>
              <span className="font-medium">-₹{discount}</span>
            </div>
          )}
          <div className="border-t border-border mt-4 pt-4 flex justify-between items-center">
            <span className="font-semibold text-foreground">Total</span>
            <span className="font-display text-2xl font-bold text-foreground">₹{finalPrice}</span>
          </div>
        </div>

        <div className="mb-6">
          <Label>Coupon Code</Label>
          <div className="flex gap-2 mt-1.5">
            <Input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Enter coupon code" disabled={couponApplied} className="h-11 rounded-xl" />
            <Button variant="outline" onClick={applyCoupon} disabled={couponApplied || !coupon} className="rounded-xl h-11">
              {couponApplied ? <CheckCircle className="h-4 w-4 text-success" /> : "Apply"}
            </Button>
          </div>
        </div>

        {finalPrice > 0 && (
          <div className="mb-6">
            <Label>Payment Method</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {methods.map(m => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border text-sm font-medium transition-all ${
                    paymentMethod === m.id
                      ? "border-primary bg-primary/5 text-primary shadow-sm"
                      : "border-border text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  <m.icon className="h-5 w-5" />
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <Button className="w-full h-12 rounded-xl text-base" onClick={handlePayment}>
          {finalPrice === 0 ? "Enroll for Free" : `Pay ₹${finalPrice}`}
        </Button>

        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
          <Shield className="h-3.5 w-3.5" />
          Secure payment powered by InsightHub
        </div>
      </motion.div>
    </div>
  );
};

export default Payment;
