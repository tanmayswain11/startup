import { motion } from 'framer-motion';
import { Share2, Code, Cpu, Wifi, Lock, Database, CloudRain, Paintbrush, Terminal } from 'lucide-react';

const detailedServices = [
  {
    id: 'saas',
    title: 'SaaS Platform Development',
    category: 'Software Engineering',
    description: 'We build highly scalable, multi-tenant SaaS applications from scratch. Our expertise covers both robust web applications and cross-platform mobile apps to ensure you reach users everywhere.',
    icon: <Code className="w-10 h-10 text-black" />,
    features: ['Multi-tenant Architectures', 'Cross-Platform Mobile Apps', 'API Development & Integration', 'High Availability Design'],
    color: 'bg-brutal-blue'
  },
  {
    id: 'ai',
    title: 'AI Product Engineering',
    category: 'Machine Learning',
    description: 'Empower your digital products with intelligence. We integrate predictive models, natural language processing, and computer vision to automate processes and unlock new business capabilities.',
    icon: <Cpu className="w-10 h-10 text-black" />,
    features: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'Custom LLM Integrations'],
    color: 'bg-brutal-pink'
  },
  {
    id: 'iot',
    title: 'IoT Connectivity Solutions',
    category: 'Hardware & Software Integration',
    description: 'Bridge the physical and digital. From sensor integration to data processing pipelines, we create end-to-end IoT ecosystems that are secure, reliable, and real-time.',
    icon: <Wifi className="w-10 h-10 text-black" />,
    features: ['Sensor Integration', 'Real-time Data Pipelines', 'Edge Computing', 'Device Management Dashboards'],
    color: 'bg-brutal-lime'
  },
  {
    id: 'blockchain',
    title: 'Blockchain Platforms',
    category: 'Decentralized Tech',
    description: 'Leverage the power of Web3. We develop secure smart contracts, decentralized applications (dApps), and private ledger platforms for finance, supply chain, and beyond.',
    icon: <Lock className="w-10 h-10 text-black" />,
    features: ['Smart Contracts', 'DeFi Applications', 'Tokenization', 'Private Consortium Ledgers'],
    color: 'bg-brutal-purple'
  },
  {
    id: 'consulting',
    title: 'Digital Transformation Consulting',
    category: 'Strategy & Advisory',
    description: 'Navigate complex technological landscapes with our expert guidance. We help modernize legacy systems, optimize workflows, and architect roadmaps for sustainable tech growth.',
    icon: <Database className="w-10 h-10 text-black" />,
    features: ['System Modernization', 'Tech Stack Selection', 'Workflow Automation', 'Technical Due Diligence'],
    color: 'bg-white'
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps Solutions',
    category: 'Infrastructure',
    description: 'Achieve ultimate reliability and speed. We set up robust cloud environments (AWS, Azure, GCP) and implement automated CI/CD pipelines so you can deploy with confidence.',
    icon: <CloudRain className="w-10 h-10 text-black" />,
    features: ['Cloud Migrations', 'CI/CD Pipelines', 'Infrastructure as Code (IaC)', '24/7 Monitoring Setup'],
    color: 'bg-brutal-yellow'
  },
  {
    id: 'design',
    title: 'Corporate Branding & Design',
    category: 'Creative Services',
    description: 'First impressions matter. We compliment our technical prowess with premium branding services including logo design, marketing banners, and cohesive UI/UX design systems.',
    icon: <Paintbrush className="w-10 h-10 text-black font-black" />,
    features: ['Logo Creation', 'Brand Guidelines', 'Marketing Banners', 'UI/UX Design Systems'],
    color: 'bg-brutal-blue'
  }
];

export default function Services() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-brutal-bg border-t-8 border-black relative overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,1) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,1) 2px, transparent 2px)', backgroundSize: '60px 60px' }}>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 bg-white border-4 border-black p-10 shadow-brutal rotate-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-black mb-6 uppercase tracking-widest shadow-brutal-sm -rotate-2"
          >
            Engineering Expertise
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 text-black tracking-tighter uppercase"
          >
            Capabilities & <br/><span className="bg-brutal-lime px-2 pb-2">Scale</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black font-bold border-l-8 border-brutal-pink pl-6 text-left"
          >
            From machine learning pipelines to decentralized infrastructure, explore how we build the world's most robust digital ecosystems.
          </motion.p>
        </div>

        {/* Services List */}
        <div className="space-y-12 relative">
          {/* Subtle connecting line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-2 bg-black -translate-x-1/2 z-0 border-x-2 border-black"></div>

          {detailedServices.map((service, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`relative w-full md:w-[45%] ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto md:mt-24'}`}
              >
                {/* Connector dot for timeline */}
                <div className={`hidden md:block absolute top-[10%] w-8 h-8 rounded-full bg-white border-4 border-black z-10 ${index % 2 === 0 ? '-right-[calc(11.11%+2.5rem-2px)]' : '-left-[calc(11.11%+2.5rem-2px)]'}`}></div>

                <div className={`brutal-card ${service.color} p-8 md:p-10 !rounded-none relative -rotate-1 hover:rotate-0`}>
                  
                  <div className="flex gap-4 items-center mb-6">
                    <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center shadow-brutal-hover">
                      {service.icon}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-black uppercase">{service.title}</h2>
                  </div>

                  <p className="text-black font-bold text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="border-t-4 border-black pt-6">
                    <div className="flex items-center gap-2 mb-4 text-black font-black uppercase tracking-widest text-sm bg-white border-4 border-black px-3 py-1 inline-flex shadow-brutal-sm">
                      <Terminal size={16} />
                      Core Capabilities
                    </div>
                    <ul className="space-y-3">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-3">
                          <div className="w-4 h-4 bg-black mt-1 shrink-0"></div>
                          <span className="text-black font-bold uppercase">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex-1 hidden lg:block"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
