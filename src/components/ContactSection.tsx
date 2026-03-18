import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", service: "", origin: "", destination: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote Request from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nFrom: ${form.origin}\nTo: ${form.destination}\nMessage: ${form.message}`
    );
    window.location.href = `mailto:info@arshpackersandmovers.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding section-alt">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-primary text-center mb-12"
        >
          Contact Us
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <Phone className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <a href="tel:+919424364906" className="text-muted-foreground hover:text-secondary transition-colors">+91 9424364906</a>
                  <br />
                  <a href="tel:+919329124527" className="text-muted-foreground hover:text-secondary transition-colors">+91 9329124527</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a href="mailto:info@arshpackersandmovers.com" className="text-muted-foreground hover:text-secondary transition-colors text-sm">info@arshpackersandmovers.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-foreground">Address</p>
                  <p className="text-muted-foreground text-sm">Shop No. 4, Ground Floor, Shri Nearby Ganesh Auto Parts, Ward No. 4, Kotma Road, Anuppur, Bijuri, Madhya Pradesh 484224</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-secondary shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-foreground">Working Hours</p>
                  <p className="text-muted-foreground text-sm">24/7 — Available anytime</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden shadow-lg group relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.912!2d81.9692324!3d23.211672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3986336d97087b91:0xbc9cc2309d8330b7!2sArsh+Packers+%26+Movers!5e0!3m2!1sen!2sin!4v1710720000000!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Arsh Packers and Movers Location"
              />
              <a 
                href="https://www.google.com/maps/place/Arsh+Packers+%26+Movers/@23.211672,81.9718073,17z/data=!4m14!1m7!3m6!1s0x3986336d97087b91:0xbc9cc2309d8330b7!2sArsh+Packers+%26+Movers!8m2!3d23.211672!4d81.9718073!16s%2Fg%2F11y3ywxvxz!3m5!1s0x3986336d97087b91:0xbc9cc2309d8330b7!8m2!3d23.211672!4d81.9718073!16s%2Fg%2F11y3ywxvxz?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-transparent cursor-pointer z-10"
                aria-label="Open location in Google Maps"
              ></a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm space-y-5">
              <h3 className="text-xl font-bold text-foreground mb-2">Get a Free Quote</h3>
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Origin Location"
                  required
                  value={form.origin}
                  onChange={(e) => setForm({ ...form, origin: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="text"
                  placeholder="Destination Location"
                  required
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select Service</option>
                <option>House Shifting</option>
                <option>Office Relocation</option>
                <option>Car Transport</option>
                <option>Bike Transport</option>
                <option>Packing & Unpacking</option>
                <option>Warehouse & Storage</option>
                <option>Loading & Unloading</option>
              </select>
              <textarea
                placeholder="Your Message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <button
                type="submit"
                className="w-full bg-secondary text-secondary-foreground py-3.5 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
              >
                Send Quote Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
