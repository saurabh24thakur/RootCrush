"use client"

import { motion } from "framer-motion"
import { Quote, Terminal } from "lucide-react"

export default function About() {
    return (
        <section id="about" className="py-32 overflow-hidden bg-white dark:bg-black relative">
            <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative mb-20 space-y-8 flex flex-col items-center"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-violet-400 uppercase tracking-wider">
                        <Terminal className="w-3 h-3" />
                        Core_Engine.v2.0
                    </div>

                    <h3 className="text-5xl md:text-6xl font-extrabold text-zinc-900 dark:text-white leading-tight">
                        The machine that <br />
                        <span className="text-violet-600 italic font-serif">thinks</span> like an engineer.
                    </h3>

                    <div className="space-y-8 text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 font-medium max-w-3xl">
                        <p>
                            Traditional monitoring relies on static thresholds and manual intervention. RootCause uses advanced neural networks to understand system architecture dynamically.
                        </p>
                        <p className="border-t border-zinc-100 dark:border-zinc-800 pt-8 italic text-zinc-500 dark:text-zinc-500">
                            "We've reduced MTTR (Mean Time To Resolution) by 85% for our enterprise clients."
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative group w-full"
                >
                    <div className="absolute -inset-4 bg-violet-600/5 rounded-[4rem] blur-2xl pointer-events-none" />
                    <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] p-12 md:p-20 text-zinc-900 dark:text-white relative border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col items-center gap-12">
                        <Quote className="w-16 h-16 text-violet-500 opacity-20" />

                        <p className="text-2xl md:text-4xl font-bold leading-tight tracking-tight max-w-2xl">
                            "Deploying RootCause was like hiring a thousand SREs overnight. The level of detail in the automated diagnostic reports is frankly terrifying."
                        </p>

                        <div className="flex items-center gap-5 pt-8 border-t border-zinc-200 dark:border-zinc-800 w-full justify-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl flex items-center justify-center text-3xl shadow-xl">
                                👨‍💻
                            </div>
                            <div className="text-left">
                                <p className="font-extrabold text-xl">Alex Volkov</p>
                                <p className="text-violet-600 dark:text-violet-400 font-mono text-sm tracking-wide">CTO, CloudScale Systems</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
