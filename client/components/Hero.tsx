"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-44 overflow-hidden bg-white dark:bg-black">
            <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center text-center space-y-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8 flex flex-col items-center"
                >
                    <h1 className="text-10xl md:text-8xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.05]">
                        Uncover the <br />
                        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
                            Source of Truth.
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                        AI-powered Root Cause Analysis for complex systems. Identify anomalies, diagnose errors, and resolve issues before they impact your users.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 pt-4">
                        <Link href="/analyze">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="bg-violet-600 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 shadow-2xl shadow-violet-600/30 hover:bg-violet-700 transition-all border border-violet-500/50 text-lg"
                            >
                                Get Started
                                <ArrowRight className="w-5 h-5" />
                            </motion.button>*9
                        </Link>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 px-10 py-5 rounded-2xl font-bold hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all shadow-xl text-lg"
                        >
                            Meet the developers
                        </motion.button>
                    </div>

                    <div className="grid grid-cols-3 gap-12 pt-16 border-t border-zinc-200 dark:border-zinc-800/50 w-full max-w-2xl">
                        <div className="space-y-1">
                            <p className="text-4xl font-bold text-violet-600">99.9%</p>
                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest leading-loose">Accuracy</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-bold text-violet-600">&lt;2s</p>
                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest leading-loose">Analysis Time</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-bold text-violet-600">24/7</p>
                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest leading-loose">Monitoring</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
