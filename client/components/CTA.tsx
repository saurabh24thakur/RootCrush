"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Terminal, Cpu } from "lucide-react"

export default function CTA() {
    return (
        <section className="py-32 px-6 bg-white dark:bg-black relative overflow-hidden">
            {/* Abstract Grid background */}
            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-violet-600/10 to-transparent -z-10" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto bg-zinc-900 rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.15)] border border-zinc-800"
            >
                {/* Animated backdrop deco */}
                <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0]
                        }}
                        transition={{ duration: 20, repeat: Infinity }}
                        className="absolute -top-1/2 -left-1/4 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px]"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            rotate: [0, -90, 0]
                        }}
                        transition={{ duration: 15, repeat: Infinity }}
                        className="absolute -bottom-1/2 -right-1/4 w-[500px] h-[500px] bg-fuchsia-600/20 rounded-full blur-[100px]"
                    />
                </div>

                <div className="relative z-10 space-y-10 max-w-4xl mx-auto">
                    <div className="flex justify-center gap-4 mb-4">
                        <div className="p-3 bg-violet-500/10 rounded-2xl border border-violet-500/20">
                            <Cpu className="w-8 h-8 text-violet-500" />
                        </div>
                        <div className="p-3 bg-fuchsia-500/10 rounded-2xl border border-fuchsia-500/20">
                            <Terminal className="w-8 h-8 text-fuchsia-500" />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-7xl font-extrabold text-white leading-[1] tracking-tighter">
                        Ready to <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">automate</span> your diagnosis?
                    </h2>

                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                        Join the elite teams using RootCause to maintain zero-downtime infrastructure. Set up your first analysis in under 5 minutes.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6 pt-6">
                        <Link href="/analyze">
                            <button className="group relative bg-violet-600 text-white px-10 py-6 rounded-2xl font-bold text-xl hover:bg-violet-700 transition-all flex items-center gap-3 shadow-2xl shadow-violet-600/20 active:scale-95">
                                Start Your Free Trial
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>
                        <button className="bg-zinc-800 text-white border border-zinc-700 px-10 py-6 rounded-2xl font-bold text-xl hover:bg-zinc-700 transition-colors shadow-xl active:scale-95">
                            Schedule Enterprise Demo
                        </button>
                    </div>

                    <p className="text-zinc-500 text-sm font-medium">No credit card required. Up to 1M events included.</p>
                </div>
            </motion.div>
        </section>
    )
}
