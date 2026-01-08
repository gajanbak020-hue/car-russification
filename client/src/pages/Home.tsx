import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Cpu, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Terminal, 
  Settings, 
  Smartphone, 
  CheckCircle2, 
  ArrowRight,
  MessageSquare,
  QrCode,
  Activity,
  Code2,
  Database,
  Lock
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>
      </div>

      {/* Navigation / Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-primary animate-pulse" />
            <span className="font-display font-bold text-xl tracking-tighter">RUSS_AUTO<span className="text-primary">.SYS</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-mono text-muted-foreground">
            <a href="#services" className="hover:text-primary transition-colors">/SERVICES</a>
            <a href="#process" className="hover:text-primary transition-colors">/PROCESS</a>
            <a href="#pricing" className="hover:text-primary transition-colors">/PRICING</a>
            <a href="#contact" className="hover:text-primary transition-colors">/CONTACT</a>
          </nav>
          <Button variant="outline" className="font-mono text-xs border-primary/50 text-primary hover:bg-primary/10 hidden sm:flex">
            <Activity className="w-4 h-4 mr-2" />
            SYSTEM_STATUS: ONLINE
          </Button>
        </div>
      </header>

      <main className="relative z-10 pt-16">
        
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="/images/hero-bg.jpg" 
              alt="Automotive HUD Interface" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>

          <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeIn}>
                <Badge variant="outline" className="font-mono text-primary border-primary/50 mb-4 px-4 py-1 rounded-none border-l-4">
                  v2.0.24 // SYSTEM UPDATE AVAILABLE
                </Badge>
                <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
                  RUSS_IFICATION <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">
                    PROTOCOL
                  </span>
                </h1>
              </motion.div>
              
              <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-xl border-l border-primary/30 pl-6 font-light">
                Professional localization of multimedia systems and instrument clusters for Chinese and Korean vehicles. 
                <span className="block mt-2 font-mono text-sm text-primary/80">
                  {'>'} UNLOCKING FULL POTENTIAL...
                </span>
              </motion.p>

              <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-none bg-primary hover:bg-primary/90 text-primary-foreground font-mono group">
                  <Zap className="w-4 h-4 mr-2 group-hover:text-yellow-300 transition-colors" />
                  INITIATE_REQUEST
                </Button>
                <Button size="lg" variant="outline" className="rounded-none border-primary/30 hover:bg-primary/10 font-mono">
                  VIEW_COMPATIBILITY_LIST
                </Button>
              </motion.div>

              <motion.div variants={fadeIn} className="grid grid-cols-3 gap-4 pt-8 border-t border-border/30">
                <div className="space-y-1">
                  <div className="text-2xl font-display font-bold text-foreground">100%</div>
                  <div className="text-xs font-mono text-muted-foreground">SAFE_PROTOCOL</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-display font-bold text-foreground">500+</div>
                  <div className="text-xs font-mono text-muted-foreground">SYSTEMS_PATCHED</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-display font-bold text-foreground">24/7</div>
                  <div className="text-xs font-mono text-muted-foreground">TECH_SUPPORT</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Visual Element - Abstract Code/HUD */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto border border-primary/20 bg-black/40 backdrop-blur-sm p-6">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
                
                <div className="h-full flex flex-col justify-between font-mono text-xs text-primary/70">
                  <div className="flex justify-between border-b border-primary/20 pb-2">
                    <span>SYS.DIAGNOSTIC</span>
                    <span className="animate-pulse">● LIVE</span>
                  </div>
                  <div className="space-y-2 my-4 flex-1 overflow-hidden">
                    <p>{'>'} DETECTING VEHICLE MODEL...</p>
                    <p className="text-white">{'>'} GEELY MONJARO DETECTED</p>
                    <p>{'>'} CHECKING FIRMWARE VERSION...</p>
                    <p>{'>'} VER: 1.5.2 [OUTDATED]</p>
                    <p>{'>'} DOWNLOADING LANGUAGE PACK [RU]...</p>
                    <div className="w-full bg-primary/20 h-1 mt-1">
                      <div className="bg-primary h-full w-[75%] animate-pulse"></div>
                    </div>
                    <p>{'>'} PATCHING MULTIMEDIA...</p>
                    <p>{'>'} PATCHING DASHBOARD...</p>
                    <p className="text-green-400">{'>'} SUCCESS. REBOOTING SYSTEM.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t border-primary/20 pt-2">
                    <div className="bg-primary/10 p-2 text-center border border-primary/20">
                      CPU: 34%
                    </div>
                    <div className="bg-primary/10 p-2 text-center border border-primary/20">
                      MEM: 12GB
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Supported Brands */}
        <section className="py-20 border-y border-border/30 bg-secondary/5">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="font-display text-3xl font-bold mb-2">SUPPORTED_VEHICLES</h2>
                <p className="text-muted-foreground font-mono text-sm">DATABASE_UPDATED: 2024.01.08</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className="rounded-none font-mono">CN_MARKET</Badge>
                <Badge variant="secondary" className="rounded-none font-mono">KR_MARKET</Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {['GEELY', 'ZEEKR', 'LIXIANG', 'VOYAH', 'KIA', 'HYUNDAI', 'GENESIS', 'TANK', 'HAVAL', 'BYD', 'CHANGAN', 'OMODA'].map((brand, i) => (
                <motion.div 
                  key={brand}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="group relative h-24 bg-card border border-border hover:border-primary/50 transition-all flex items-center justify-center overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <span className="font-display font-bold text-lg tracking-widest group-hover:text-primary transition-colors relative z-10">
                    {brand}
                  </span>
                  <div className="absolute top-1 right-1 w-1 h-1 bg-primary/30 group-hover:bg-primary transition-colors"></div>
                  <div className="absolute bottom-1 left-1 w-1 h-1 bg-primary/30 group-hover:bg-primary transition-colors"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 relative">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary font-mono rounded-none">SYSTEM_MODULES</Badge>
              <h2 className="font-display text-4xl font-bold mb-4">AVAILABLE_SERVICES</h2>
              <p className="text-muted-foreground">
                Comprehensive software modification for all vehicle subsystems. 
                We operate at the kernel level to ensure stability and native performance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Smartphone className="w-8 h-8" />,
                  title: "MULTIMEDIA_UNIT",
                  desc: "Full Android system localization, app installation (Yandex, YouTube), and voice assistant configuration.",
                  image: "/images/service-multimedia.jpg"
                },
                {
                  icon: <Cpu className="w-8 h-8" />,
                  title: "DASHBOARD_CLUSTER",
                  desc: "Translation of all instrument panel warnings, menus, and trip computer data into correct Russian.",
                  image: "/images/service-dashboard.jpg"
                },
                {
                  icon: <Layers className="w-8 h-8" />,
                  title: "ENGINEERING_MENU",
                  desc: "Unlocking hidden developer settings, enabling ADB, and removing speed/video restrictions.",
                  image: "/images/process-diagnostic.jpg"
                },
                {
                  icon: <Globe className="w-8 h-8" />,
                  title: "NAVIGATION_MAPS",
                  desc: "Integration of local maps and navigation services with real-time traffic updates.",
                  image: "/images/hero-bg.jpg"
                }
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative bg-card border border-border overflow-hidden h-full flex flex-col"
                >
                  <div className="h-48 overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors"></div>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-card to-transparent z-20"></div>
                  </div>
                  <div className="p-6 relative z-30 flex-1 flex flex-col">
                    <div className="mb-4 text-primary p-2 bg-primary/10 w-fit border border-primary/20">
                      {service.icon}
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">
                      {service.desc}
                    </p>
                    <div className="flex items-center text-xs font-mono text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="mr-2">ACCESS_MODULE</span> <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-24 bg-secondary/5 border-y border-border/30">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <Badge variant="outline" className="mb-4 border-primary/30 text-primary font-mono rounded-none">WORKFLOW</Badge>
                <h2 className="font-display text-4xl font-bold mb-6">EXECUTION_PROTOCOL</h2>
                <p className="text-muted-foreground mb-8">
                  Our process mimics OEM diagnostic procedures. We ensure data integrity at every step with redundant backups and verification checksums.
                </p>
                
                <div className="space-y-8 relative">
                  <div className="absolute left-3 top-4 bottom-4 w-px bg-border"></div>
                  
                  {[
                    { title: "DIAGNOSTIC_SCAN", desc: "Hardware compatibility check and firmware version analysis." },
                    { title: "DATA_BACKUP", desc: "Full system dump to secure cloud storage before modification." },
                    { title: "FIRMWARE_INJECTION", desc: "Flashing localized packages via OBD-II or direct chip connection." },
                    { title: "SYSTEM_VERIFICATION", desc: "Functional testing of all modules and error code clearing." }
                  ].map((step, i) => (
                    <div key={i} className="relative pl-10">
                      <div className="absolute left-0 top-1 w-6 h-6 bg-background border border-primary rounded-none flex items-center justify-center z-10">
                        <div className="w-2 h-2 bg-primary"></div>
                      </div>
                      <h4 className="font-display font-bold text-lg mb-1">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="w-full md:w-1/2 relative">
                <div className="relative aspect-square border border-border bg-black/50 p-1">
                  <div className="absolute inset-0 bg-[url('/images/process-diagnostic.jpg')] bg-cover bg-center opacity-50"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,0,0,.1)_25%,rgba(255,0,0,.1)_26%,transparent_27%,transparent_74%,rgba(255,0,0,.1)_75%,rgba(255,0,0,.1)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(255,0,0,.1)_25%,rgba(255,0,0,.1)_26%,transparent_27%,transparent_74%,rgba(255,0,0,.1)_75%,rgba(255,0,0,.1)_76%,transparent_77%,transparent)] bg-[length:50px_50px]"></div>
                  
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border border-primary/30 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-mono font-bold text-primary animate-pulse">98%</div>
                      <div className="text-xs font-mono text-primary/70 mt-2">PROCESSING...</div>
                    </div>
                  </div>
                  
                  {/* Decorative corners */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <CardHeader>
                  <ShieldCheck className="w-10 h-10 text-primary mb-2" />
                  <CardTitle className="font-display">NO_RISK_GUARANTEE</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  We use official manufacturer protocols. No risk of "bricking" the unit. 
                  Full rollback capability to factory state is always preserved.
                </CardContent>
              </Card>
              
              <Card className="bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Code2 className="w-10 h-10 text-primary mb-2" />
                  <CardTitle className="font-display">NATIVE_INTEGRATION</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Translations are context-aware, not machine generated. 
                  Fonts and UI elements are adjusted to fit perfectly within the original interface.
                </CardContent>
              </Card>
              
              <Card className="bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Database className="w-10 h-10 text-primary mb-2" />
                  <CardTitle className="font-display">LIFETIME_WARRANTY</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  One-time payment for the service. If the dealer resets your firmware during maintenance, 
                  we restore our patch for free.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-secondary/5 border-y border-border/30">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold mb-4">SERVICE_COST</h2>
              <p className="text-muted-foreground">Transparent pricing. No hidden fees. No subscriptions.</p>
            </div>

            <div className="relative bg-card border border-border p-8 md:p-12">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="space-y-4 flex-1">
                  <h3 className="font-display text-2xl font-bold">FULL_LOCALIZATION_PACK</h3>
                  <ul className="space-y-2">
                    {['Multimedia System Russification', 'Dashboard Cluster Translation', 'App Store & Navigation Install', 'Voice Assistant Setup', 'Lifetime Warranty'].map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="text-center md:text-right">
                  <div className="text-sm font-mono text-muted-foreground mb-1">FIXED_PRICE</div>
                  <div className="text-5xl font-display font-bold text-primary mb-4">
                    ₽45,000
                  </div>
                  <Button size="lg" className="w-full md:w-auto rounded-none bg-primary hover:bg-primary/90 text-primary-foreground font-mono">
                    BOOK_APPOINTMENT
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <Badge variant="outline" className="mb-4 border-primary/30 text-primary font-mono rounded-none">COMMUNICATION</Badge>
                <h2 className="font-display text-4xl font-bold mb-6">ESTABLISH_CONNECTION</h2>
                <p className="text-muted-foreground mb-8">
                  Ready to upgrade your vehicle? Send us a message with your car model and year. 
                  Our engineers will confirm compatibility instantly.
                </p>

                <div className="flex flex-col gap-4">
                  <Button variant="outline" className="h-14 justify-start text-lg font-mono border-primary/30 hover:bg-primary/10 hover:text-primary hover:border-primary transition-all group">
                    <MessageSquare className="w-5 h-5 mr-4 group-hover:text-blue-400" />
                    TELEGRAM_CHANNEL
                    <ArrowRight className="ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                  <Button variant="outline" className="h-14 justify-start text-lg font-mono border-primary/30 hover:bg-primary/10 hover:text-primary hover:border-primary transition-all group">
                    <MessageSquare className="w-5 h-5 mr-4 group-hover:text-green-400" />
                    WHATSAPP_BUSINESS
                    <ArrowRight className="ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </div>
              </div>

              <div className="bg-card border border-border p-8 relative">
                <div className="absolute top-4 right-4">
                  <QrCode className="w-12 h-12 text-primary opacity-50" />
                </div>
                <h3 className="font-display text-xl font-bold mb-6">QUICK_REQUEST_FORM</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-muted-foreground">VEHICLE_BRAND</label>
                      <input type="text" className="w-full bg-background border border-border p-3 text-sm focus:border-primary focus:outline-none transition-colors" placeholder="e.g. ZEEKR" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-muted-foreground">MODEL_YEAR</label>
                      <input type="text" className="w-full bg-background border border-border p-3 text-sm focus:border-primary focus:outline-none transition-colors" placeholder="e.g. 2023" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-foreground">CONTACT_NUMBER</label>
                    <input type="tel" className="w-full bg-background border border-border p-3 text-sm focus:border-primary focus:outline-none transition-colors" placeholder="+7 (999) 000-00-00" />
                  </div>
                  <Button className="w-full rounded-none bg-primary hover:bg-primary/90 text-primary-foreground font-mono mt-4">
                    SEND_DATA_PACKET
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-border/30 bg-background text-center">
          <div className="container">
            <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
              <Terminal className="w-4 h-4" />
              <span className="font-display font-bold tracking-tighter">RUSS_AUTO.SYS</span>
            </div>
            <p className="text-xs font-mono text-muted-foreground">
              © 2024 SYSTEM CORE. ALL RIGHTS RESERVED. <br />
              UNAUTHORIZED REPRODUCTION OF FIRMWARE IS PROHIBITED.
            </p>
          </div>
        </footer>

      </main>
    </div>
  );
}
