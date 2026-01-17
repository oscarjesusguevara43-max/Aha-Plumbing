import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Wrench, Flame, Droplets, Clock, MapPin, Phone, CheckCircle, Shield, Award } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/professional_plumber_working_on_a_sink.png";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-heading font-bold text-4xl md:text-6xl mb-6 leading-tight text-white drop-shadow-lg">
              Fast and Reliable<br />Plumbing & Heating Solutions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto font-light">
              Serving Surrey and surrounding areas. Available 24/7 for all your emergencies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-white font-bold text-lg px-8 h-14 rounded-full shadow-lg hover:scale-105 transition-transform"
              >
                Request 24/7 Service
              </Button>
              <Button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                variant="outline" 
                className="bg-white/10 hover:bg-white/20 text-white border-white/40 font-semibold text-lg px-8 h-14 rounded-full backdrop-blur-sm"
              >
                View Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Services</h2>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Droplets, title: "Leak Repair", desc: "Expert detection and repair of all types of leaks." },
              { icon: Flame, title: "Water Heaters", desc: "Installation and maintenance of water heating systems." },
              { icon: Wrench, title: "Heating & Gas", desc: "Gas fitting, furnace repair, and heating solutions." },
              { icon: Clock, title: "24/7 Emergency", desc: "Round-the-clock service for urgent plumbing needs." },
            ].map((service, i) => (
              <Card key={i} className="group hover:shadow-xl transition-all hover:-translate-y-1 border-none shadow-md">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-gray-800">{service.title}</h3>
                  <p className="text-muted-foreground">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Over 15 Years of Experience</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We are a family-owned business focused on trust, cleanliness, and speed. With over a decade and a half of serving the Surrey community, we understand that plumbing issues need immediate, professional attention.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Honest and transparent pricing",
                  "Licensed and certified professionals",
                  "Clean and respectful of your home",
                  "Prompt and punctual service"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="font-medium text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-primary font-bold bg-primary/5 px-4 py-2 rounded-lg">
                  <Shield className="w-5 h-5" />
                  Licensed
                </div>
                <div className="flex items-center gap-2 text-primary font-bold bg-primary/5 px-4 py-2 rounded-lg">
                  <Award className="w-5 h-5" />
                  Certified
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-secondary/10 rounded-full blur-3xl transform scale-90 translate-y-4" />
                <img src="/mascot.jpg" alt="Aha Plumbing Mascot" className="relative z-10 w-80 md:w-96 drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">What Our Customers Say</h2>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "I called about a water leak and they arrived in less than 30 minutes. Very professional and friendly. Highly recommended!", name: "Laura M.", loc: "Surrey" },
              { text: "The best plumbing service I've used. They fixed my heating system quickly and the price was very fair.", name: "James R.", loc: "Delta" },
              { text: "Honest reliable team. They explained everything clearly and left the place spotless. Will definitely use again.", name: "Sarah K.", loc: "White Rock" }
            ].map((t, i) => (
              <Card key={i} className="bg-white/10 border-white/20 backdrop-blur-sm text-white">
                <CardContent className="p-6">
                  <div className="flex gap-1 text-yellow-400 mb-4">
                    {[1,2,3,4,5].map(s => <span key={s}>★</span>)}
                  </div>
                  <p className="text-lg italic mb-6 text-white/90">"{t.text}"</p>
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-sm text-white/60">{t.loc}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Contact Us</h2>
              <p className="text-muted-foreground mb-8">
                Ready to help you 24/7. Fill out the form or give us a call directly.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Location</h4>
                    <p className="text-muted-foreground">6330 134a St, Surrey, BC V3W 1J5, Canada</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Phone & WhatsApp</h4>
                    <p className="text-muted-foreground">(604) 780-0790</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Hours</h4>
                    <p className="text-muted-foreground">Monday to Sunday: 24 Hours</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="w-full h-64 bg-gray-100 rounded-xl overflow-hidden shadow-inner">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2610.763445889604!2d-122.84687562325327!3d49.12874997136976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d9c7bd300001%3A0x7c7c7c7c7c7c7c7c!2s6330%20134a%20St%2C%20Surrey%2C%20BC%20V3W%201J5%2C%20Canada!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="bg-muted/30 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-primary mb-6">Send us a Message</h3>
              <form 
                className="space-y-4" 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent successfully! We will contact you shortly.");
                  (e.target as HTMLFormElement).reset();
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input required placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input required placeholder="Your number" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input required type="email" placeholder="email@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Service Needed</label>
                  <Input required placeholder="e.g. Leak repair, Heating..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea required placeholder="Tell us about your problem..." className="min-h-[120px]" />
                </div>
                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-12 text-lg">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}