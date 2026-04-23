"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Tilt from "react-parallax-tilt";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ShieldCheck, 
  CloudLightning, 
  Bug, 
  Users, 
  Server, 
  FileLock2,
  Crosshair,
  Timer,
  BrainCircuit,
  ArrowRight,
  Shield,
  Lock
} from "lucide-react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yHeroElements = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden" ref={containerRef}>
      {/* Background Grid & Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#323232_1px,transparent_1px),linear-gradient(to_bottom,#323232_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <motion.div 
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]"
          style={{ y: yBackground }}
        />
        <motion.div 
          className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-accent/10 blur-[150px]"
        />
      </div>

      {/* Navbar */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/60 backdrop-blur-xl"
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tighter">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <span>Nexus<span className="text-primary">Sec</span></span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#why-us" className="hover:text-primary transition-colors">Why Us</a>
            <a href="#work" className="hover:text-primary transition-colors">Work</a>
          </div>
          <Button className="bg-primary text-black hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(247,147,30,0.3)] transition-all">
            Get Protected
          </Button>
        </div>
      </motion.nav>

      <main className="relative z-10 pt-32 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-6 min-h-[85vh] flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex flex-col items-start gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen IT Security
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Secure Your Digital Future With <span className="text-primary">Confidence</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Enterprise-grade cybersecurity and IT infrastructure services. We protect your assets with advanced threat detection, proactive monitoring, and zero-trust architecture.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary text-black hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(247,147,30,0.4)] transition-all px-8 text-base h-12">
                Start Free Assessment
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:border-primary hover:bg-primary/5 transition-all px-8 text-base h-12">
                Explore Services
              </Button>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 relative w-full max-w-[500px] lg:max-w-none aspect-square lg:aspect-auto h-[500px]"
            style={{ y: yHeroElements }}
          >
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              scale={1.02}
              transitionSpeed={2000}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="relative w-full max-w-md h-auto p-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-2xl shadow-2xl">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xs font-mono text-green-400 flex items-center gap-2">
                    <Shield className="w-4 h-4" /> System Secure
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/20 text-primary">
                      <Lock className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Encryption Active</div>
                      <div className="text-xs text-muted-foreground">AES-256 Bit</div>
                    </div>
                    <div className="ml-auto text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">OK</div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/20 text-primary">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Threats Blocked</div>
                      <div className="text-xs text-muted-foreground">1,204 Today</div>
                    </div>
                    <div className="ml-auto text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">OK</div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex items-end gap-2 h-24">
                    {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
                      <motion.div 
                        key={i}
                        className="flex-1 bg-gradient-to-t from-primary/80 to-primary/20 rounded-t-sm"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 p-4 rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-xl flex items-center gap-3"
            >
              <Crosshair className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold">Zero Trust</span>
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-1/4 p-4 rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl shadow-xl flex items-center gap-3"
            >
              <Timer className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold">24/7 SOC</span>
            </motion.div>
          </motion.div>
        </section>

        {/* Trusted By */}
        <section className="border-y border-border/50 bg-black/20 py-12 mt-20">
          <div className="container mx-auto px-6">
            <p className="text-center text-sm font-semibold tracking-widest text-muted-foreground uppercase mb-8">
              Trusted by innovative companies worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {['TechCorp', 'GlobalNet', 'DataSys', 'CloudSync', 'SecureX'].map((company, i) => (
                <div key={i} className="text-xl md:text-2xl font-bold tracking-tight text-foreground/80">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="container mx-auto px-6 py-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our <span className="text-primary">Services</span></h2>
            <p className="text-lg text-muted-foreground">Comprehensive security solutions tailored for modern enterprise environments.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "Managed Security", desc: "24/7 monitoring and response to identify and neutralize threats before they impact your business." },
              { icon: CloudLightning, title: "Cloud Protection", desc: "Secure your AWS, Azure, and GCP environments with automated compliance and threat detection." },
              { icon: Bug, title: "Penetration Testing", desc: "Ethical hacking to uncover vulnerabilities in your applications and infrastructure." },
              { icon: Users, title: "Security Awareness", desc: "Train your employees to recognize and prevent phishing, social engineering, and cyber attacks." },
              { icon: Server, title: "IT Infrastructure", desc: "Robust, scalable, and secure network design and management for modern workplaces." },
              { icon: FileLock2, title: "Compliance Audits", desc: "Ensure your organization meets regulatory requirements like SOC 2, HIPAA, and GDPR." },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
              >
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2500} className="h-full">
                  <Card className="h-full p-8 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-colors group">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                    <a href="#" className="inline-flex items-center gap-2 text-primary font-medium group-hover:text-primary-hover transition-colors mt-auto">
                      Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Card>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-us" className="bg-card/30 border-y border-border/50 py-32 relative overflow-hidden">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none rounded-2xl"></div>
              <pre className="text-sm font-mono text-muted-foreground overflow-x-auto">
                <code>
                  <span className="text-purple-400">function</span> <span className="text-blue-400">secureSystem</span>(data) {'{\n'}
                  {'  '}const encrypted = encrypt(data, config.key);{'\n'}
                  {'  '}if (validate(encrypted)) {'{\n'}
                  {'    '}<span className="text-primary">return</span> sendToVault(encrypted);{'\n'}
                  {'  }'}{'\n'}
                  {'  '}throw new <span className="text-yellow-400">SecurityError</span>('Validation failed');{'\n'}
                  {'}'}
                </code>
              </pre>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Partner With <span className="text-primary">NexusSec</span>?</h2>
              <p className="text-lg text-muted-foreground mb-10">We don't just react to threats; we anticipate them. Our military-grade security posture ensures your business stays resilient.</p>
              
              <div className="space-y-8">
                {[
                  { icon: Crosshair, title: "Proactive Defense", desc: "AI-driven threat hunting stops attacks before execution." },
                  { icon: Timer, title: "Rapid Response", desc: "15-minute SLA for critical security incidents." },
                  { icon: BrainCircuit, title: "Expert Intelligence", desc: "Our SOC team comprises elite analysts and researchers." },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Case Studies */}
        <section id="work" className="container mx-auto px-6 py-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Proven <span className="text-primary">Results</span></h2>
            <p className="text-lg text-muted-foreground">See how we've helped organizations secure their infrastructure and maintain compliance.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { tag: "Financial Services", title: "Zero-Trust Migration for Global Bank", desc: "Implemented a comprehensive zero-trust architecture, reducing attack surface by 78%." },
              { tag: "Healthcare", title: "Ransomware Recovery & Hardening", desc: "Restored systems from a severe ransomware attack within 24 hours." },
              { tag: "SaaS Startup", title: "SOC 2 Type II Readiness", desc: "Built a scalable security program leading to a successful SOC 2 audit in 3 months." },
            ].map((study, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden bg-card/40 border-border hover:border-primary/50 transition-all group cursor-pointer h-full flex flex-col">
                  <div className="h-48 bg-gradient-to-br from-secondary to-background relative p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-primary text-xs font-semibold border border-white/10">
                      {study.tag}
                    </span>
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{study.title}</h3>
                    <p className="text-muted-foreground">{study.desc}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-6 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-primary/20 bg-card/80 backdrop-blur-xl p-12 lg:p-20 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none"></div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Ready to secure your digital assets?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10">
              Get a comprehensive security assessment and discover vulnerabilities before attackers do.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <Button size="lg" className="bg-primary text-black hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(247,147,30,0.4)] px-8 text-base h-12">
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:border-primary px-8 text-base h-12">
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-black/40 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 text-xl font-bold tracking-tighter mb-4">
                <ShieldCheck className="w-8 h-8 text-primary" />
                <span>Nexus<span className="text-primary">Sec</span></span>
              </div>
              <p className="text-muted-foreground mb-6">Premium cybersecurity and IT services for forward-thinking enterprises.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Managed Security</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Penetration Testing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cloud Security</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Incident Response</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground pt-8 border-t border-border/50">
            &copy; 2026 Nexus Security. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
