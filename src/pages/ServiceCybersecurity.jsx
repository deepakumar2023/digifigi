import React from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle, ArrowLeft, ShieldCheck, Lock, Eye,
    Zap, FileCheck, ShieldAlert, Layers, Rocket,
    Server, Database, Activity, Globe, HardDrive, Terminal
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
    { title: 'Threat Intelligence', desc: 'Proactive monitoring and analysis of emerging cyber threats and vulnerabilities.' },
    { title: 'IT Compliance', desc: 'Ensuring your infrastructure aligns with ISO, SOC2, and GDPR standards.' },
    { title: 'Vulnerability Assessment', desc: 'Rigorous penetration testing and security audits for your digital assets.' },
    { title: 'Incident Response', desc: 'Rapid containment and recovery strategies for security breaches.' },
];

export default function ServiceCybersecurity() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white selection:bg-accent-500 selection:text-white">
            {/* Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px]" />
            </div>

            <div className="relative pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Navigation */}
                <Link to="/" className="group inline-flex items-center text-gray-400 hover:text-accent-400 mb-12 transition-all">
                    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Hub
                </Link>

                {/* Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-400 text-sm font-medium mb-6">
                            Enterprise Resilience
                        </span>
                        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
                            Defending the <br />
                            <span className="bg-gradient-to-r from-red-400 via-primary-400 to-accent-400 bg-clip-text text-transparent">
                                Digital Frontier
                            </span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
                            We provide comprehensive Cybersecurity and IT Compliance audits to safeguard your business infrastructure against the evolving landscape of digital threats.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-2xl font-bold hover:shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] transition-all">
                                Audit Your Security
                            </a>
                            <div className="flex -space-x-3">
                                <div className="w-12 h-12 rounded-full bg-white/5 border-2 border-[#0a0a0f] flex items-center justify-center p-2 backdrop-blur-md" title="ISO 27001">
                                    <ShieldCheck className="text-primary-400" />
                                </div>
                                <div className="w-12 h-12 rounded-full bg-white/5 border-2 border-[#0a0a0f] flex items-center justify-center p-2 backdrop-blur-md" title="GDPR">
                                    <FileCheck className="text-accent-400" />
                                </div>
                                <div className="w-12 h-12 rounded-full bg-white/5 border-2 border-[#0a0a0f] flex items-center justify-center p-2 backdrop-blur-md" title="SOC2">
                                    <Lock className="text-red-400" />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual Area */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative"
                    >
                        <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-1 border border-white/10 shadow-2xl overflow-hidden">
                            <div className="bg-[#0d0d14] rounded-[22px] p-8 font-mono text-sm leading-relaxed">
                                <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                                    <Activity className="w-4 h-4 text-primary-500" />
                                    <span className="text-gray-500 uppercase tracking-widest text-[10px]">Real-time Threat Monitoring: Active</span>
                                </div>
                                <p className="text-red-400">// Firewall Log Analysis</p>
                                <p className="text-gray-400">STATUS: Blocked 1,242 suspicious requests today.</p>

                                <p className="mt-4 text-accent-400">// Compliance Check</p>
                                <p className="text-gray-400">Scanning infrastructure for CVE-2024-XXXX...</p>
                                <p className="text-primary-400">RESULT: Patch applied. System Secure.</p>
                            </div>
                        </div>
                        {/* Shield Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="absolute -bottom-6 -right-6 bg-primary-600 rounded-3xl p-6 shadow-xl"
                        >
                            <ShieldAlert className="w-8 h-8 text-white mb-2" />
                            <div className="text-2xl font-bold tracking-tighter">100%</div>
                            <div className="text-xs opacity-80 uppercase tracking-widest">Compliance</div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Bento Grid Features */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32"
                >
                    {features.map((f, i) => (
                        <motion.div key={i} variants={item} className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] transition-all">
                            <div className="w-12 h-12 bg-primary-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <CheckCircle className="w-6 h-6 text-primary-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Workflow Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-10 rounded-[40px] bg-gradient-to-br from-white/10 to-transparent border border-white/10">
                            <Terminal className="w-10 h-10 text-primary-400 mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Penetration Testing</h3>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-center gap-3"><Eye className="w-4 h-4" /> Comprehensive Vulnerability Scans</li>
                                <li className="flex items-center gap-3"><Lock className="w-4 h-4" /> Ethical Hacking Simulations</li>
                                <li className="flex items-center gap-3"><Layers className="w-4 h-4" /> API & Cloud Security Audits</li>
                                <li className="flex items-center gap-3"><Globe className="w-4 h-4" /> External Perimeter Defense</li>
                            </ul>
                        </div>

                        <div className="p-10 rounded-[40px] bg-gradient-to-br from-white/10 to-transparent border border-white/10">
                            <FileCheck className="w-10 h-10 text-accent-400 mb-6" />
                            <h3 className="text-2xl font-bold mb-4">IT Compliance</h3>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-center gap-3"><ShieldCheck className="w-4 h-4" /> ISO 27001 Readiness</li>
                                <li className="flex items-center gap-3"><Database className="w-4 h-4" /> HIPAA/GDPR Data Privacy</li>
                                <li className="flex items-center gap-3"><HardDrive className="w-4 h-4" /> SOC2 Infrastructure Compliance</li>
                                <li className="flex items-center gap-3"><Server className="w-4 h-4" /> Network Governance Policies</li>
                            </ul>
                        </div>
                    </div>

                    <aside className="space-y-8">
                        <div className="p-8 rounded-3xl bg-primary-600/10 border border-primary-500/20">
                            <ShieldAlert className="w-8 h-8 text-primary-400 mb-4" />
                            <h4 className="text-lg font-bold mb-4">Urgent Response</h4>
                            <p className="text-gray-400 text-sm mb-4">24/7 emergency incident response for active security threats.</p>
                            <div className="flex flex-wrap gap-2">
                                {['DDoS Mitigation', 'Forensics', 'Recovery', 'Hardening'].map(t => (
                                    <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-gray-300">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 rounded-[2rem] bg-accent-600/10 border border-accent-500/20">
                            <Rocket className="w-8 h-8 text-accent-400 mb-4" />
                            <h4 className="text-lg font-bold mb-4">Future-Proofing</h4>
                            <p className="text-gray-400 text-sm leading-relaxed italic">
                                "We don't just patch holes; we architect resilient systems that adapt to the next generation of cyber threats."
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
