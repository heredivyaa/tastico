"use client";

import { Button } from "@/components/ui/button";
import { userService } from "@/services/user.service";
import { useRouter } from "next/navigation";

export default function Step1() {
  const router = useRouter();

  const proceed = async () => {
    await userService.applyForPartner();
    router.push("/user/apply-for-partner/step-2");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-2xl card space-y-6">

        {/* HEADER */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-foreground">
            Become a TASTICO Partner
          </h1>

          <p className="text-sm text-muted-foreground">
            Please read and accept our Terms & Conditions
          </p>
        </div>

        {/* TERMS BOX */}
        <div
          className="
            h-96 overflow-y-auto
            rounded-xl
            border border-border
            bg-muted
            p-4
            space-y-4
            text-sm
            text-foreground
          "
        >
          {/* English */}
          <p className="font-semibold text-foreground">
            TASTICO – Taste At Service
          </p>

          <p>
            TASTICO is India’s trusted home-service platform for booking
            professional chefs, cooks, bartenders, waiters, cleaners,
            ingredient delivery, and designer cakes.
          </p>

          <p>
            We provide premium hospitality services for daily meals,
            birthdays, anniversaries, pooja ceremonies, festivals,
            get-togethers, and corporate events.
          </p>

          <p className="font-semibold text-foreground">
            Registration Fee
          </p>

          <p>
            To become a TASTICO Partner / Chef, a one-time registration fee of
            <span className="font-semibold"> ₹149 </span>
            is required. This fee is non-refundable and helps us maintain
            verification, onboarding, and platform quality.
          </p>

          <p>
            All service partners must follow TASTICO’s hygiene, safety,
            punctuality, and customer satisfaction guidelines.
          </p>

          <hr className="border-border" />

          {/* Hindi */}
          <p className="font-semibold text-foreground">
            नियम और शर्तें (Hindi)
          </p>

          <p>
            TASTICO भारत का एक भरोसेमंद होम-सर्विस प्लेटफॉर्म है, जहाँ
            प्रोफेशनल शेफ, कुक, वेटर, बारटेंडर, क्लीनर और अन्य सेवाएँ
            बुक की जाती हैं।
          </p>

          <p>
            हम घर पर स्वाद और प्रीमियम हॉस्पिटैलिटी सेवाएँ प्रदान करते हैं,
            जैसे – रोज़मर्रा का खाना, बर्थडे, पूजा, त्योहार, पारिवारिक
            कार्यक्रम और कॉर्पोरेट इवेंट।
          </p>

          <p className="font-semibold text-foreground">
            पंजीकरण शुल्क
          </p>

          <p>
            TASTICO पार्टनर / शेफ बनने के लिए
            <span className="font-semibold"> ₹149 </span>
            का एक बार का पंजीकरण शुल्क देना अनिवार्य है।
            यह शुल्क वापस नहीं किया जाएगा और इसका उपयोग
            वेरिफिकेशन व ऑनबोर्डिंग प्रक्रिया के लिए किया जाता है।
          </p>

          <p>
            सभी पार्टनर्स को TASTICO की
            स्वच्छता, सुरक्षा, समयपालन और
            ग्राहक संतुष्टि नीतियों का पालन करना होगा।
          </p>

          <div>
            <p className="font-semibold text-foreground mb-1">
              संपर्क करें / Support
            </p>
            <p>Phone: 📞 6209628084</p>
            <p>Email: ✉ help.tatsico@gmail.com</p>
          </div>

          <p className="text-xs text-muted-foreground">
            © 2025 TASTICO. All Rights Reserved.
          </p>
        </div>

        {/* Support Info Banner */}
        <div className="bg-primary/10 border border-primary/20 p-3 rounded-xl text-center space-y-1">
          <p className="text-xs font-bold text-primary uppercase tracking-wider">Sahayata / Support ke liye</p>
          <p className="text-sm font-black text-foreground">📞 6209628084</p>
          <p className="text-xs text-muted-foreground">✉ help.tatsico@gmail.com</p>
        </div>

        {/* ACTION */}
        <div className="flex justify-end">
          <Button
            onClick={proceed}
            className="rounded-xl px-6"
          >
            Agree & Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
