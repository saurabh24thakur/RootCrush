"use client"

import { motion } from "framer-motion"
import { Search, Zap, Activity, ShieldCheck, BrainCircuit, BarChart3 } from "lucide-react"

const features = [
    {
        title: "Instant Root Cause",
        description: "Go beyond logs. AI automatically traces the origin of any system failure in milliseconds.",
        icon: BrainCircuit,
        color: "bg-violet-500/10 text-violet-600",
    },
    {
        title: "Predictive Monitoring",
        description: "Identify patterns that lead to crashes before they happen with our 'Future-Trace' engine.",
        icon: Zap,
        color: "bg-amber-500/10 text-amber-600",
    },
    {
        title: "Smart Filtering",
        description: "Say goodbye to alert fatigue. We cluster related errors and highlight the high-priority ones.",
        icon: Search,
        color: "bg-blue-500/10 text-blue-600",
    },
    {
        title: "Automated Fixes",
        description: "Generate suggested remediation code or trigger automated rollbacks with one click.",
        icon: ShieldCheck,
        color: "bg-emerald-500/10 text-emerald-600",
    },
    {
        title: "Global Metrics",
        description: "Visual Dashboards that show the health of your entire infrastructure at a glance.",
        icon: Activity,
        color: "bg-rose-500/10 text-rose-600",
    },
    {
        title: "Depth Analysis",
        description: "Deep dive into your stack—from high-level API calls down to the kernel level.",
        icon: BarChart3,
        color: "bg-indigo-500/10 text-indigo-600",
    },
]

export default function Features() {
    return (
        <section id="features" className="py-24 bg-white dark:bg-black relative overflow-hidden">
            {/* Subtle deco */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center space-y-4 mb-20">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-sm font-bold uppercase tracking-[0.3em] text-violet-600"
                    >
                        Capabilities
                    </motion.h2>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white">
                        More than just <span className="text-violet-600 italic">monitoring.</span>
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Standard tools tell you something is wrong. RootCause tells you <span className="font-bold underline decoration-violet-500/30">why</span> it happened and how to fix it immediately.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group p-8 rounded-[2.5rem] bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-violet-500/30 dark:hover:border-violet-500/30 transition-all shadow-sm hover:shadow-2xl"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform`}>
                                <feature.icon className="w-8 h-8" />
                            </div>
                            <h4 className="text-2xl font-bold mb-4 dark:text-white tracking-tight">{feature.title}</h4>
                            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-[17px]">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
