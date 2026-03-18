import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface QuoteFormProps {
  onClose: () => void;
  selectedService?: string;
}

const services = [
  "House Shifting",
  "Office Relocation",
  "Car Transport",
  "Bike Transport",
  "Packing & Unpacking",
  "Warehouse & Storage",
  "Loading & Unloading",
  "Pet Relocation",
];

const QuoteForm = ({ onClose, selectedService }: QuoteFormProps) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: selectedService || "",
    origin: "",
    destination: "",
    message: "",
  });

  useEffect(() => {
    if (selectedService) {
      setForm(f => ({ ...f, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote Request from ${form.name} for ${form.service}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nFrom: ${form.origin}\nTo: ${form.destination}\nMessage: ${form.message}`
    );
    window.location.href = `mailto:info@arshpackersandmovers.com?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg bg-card border border-border rounded-2xl p-6 md:p-8 shadow-2xl"
      >
        <motion.button
          whileHover={{ rotate: 90 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors p-2"
        >
          <X size={24} />
        </motion.button>

        <h3 className="text-2xl font-bold text-foreground mb-6">Get a Free Quote</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <Input
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="transition-all duration-300 focus:ring-2 focus:ring-secondary"
              />
            </motion.div>
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <Input
                type="tel"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="transition-all duration-300 focus:ring-2 focus:ring-secondary"
              />
            </motion.div>
          </div>

          <Select
            value={form.service}
            onValueChange={(val) => setForm({ ...form, service: val })}
            required
          >
            <SelectTrigger className="transition-all duration-300 focus:ring-2 focus:ring-secondary">
              <SelectValue placeholder="Select Service" />
            </SelectTrigger>
            <SelectContent>
              {services.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <Input
                placeholder="Origin Location"
                required
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                className="transition-all duration-300 focus:ring-2 focus:ring-secondary"
              />
            </motion.div>
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <Input
                placeholder="Destination Location"
                required
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                className="transition-all duration-300 focus:ring-2 focus:ring-secondary"
              />
            </motion.div>
          </div>

          <motion.div whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <Textarea
              placeholder="Your Message (Optional)"
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="resize-none transition-all duration-300 focus:ring-2 focus:ring-secondary"
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:opacity-90 font-bold text-lg h-12 shadow-lg hover:shadow-secondary/20 transition-all duration-300">
              Send Quote Request
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
};

export default QuoteForm;
