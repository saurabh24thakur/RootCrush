import Link from "next/link"
import { Cpu, Mail, Globe, Share2, MessageSquare } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-zinc-50 dark:bg-black border-t border-zinc-200 dark:border-zinc-800 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    <div className="space-y-8">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-violet-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
                                <Cpu className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold tracking-tighter text-zinc-900 dark:text-white">
                                Root<span className="text-violet-500">Cause</span>
                            </span>
                        </Link>
                        <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
                            Pioneering the future of autonomous infrastructure maintenance with advanced AI diagnostics.
                        </p>
                        <div className="flex gap-5">
                            {[Mail, Globe, Share2, MessageSquare].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-violet-600 hover:border-violet-600 dark:hover:text-violet-400 dark:hover:border-violet-400 transition-all shadow-sm flex-shrink-0"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-zinc-900 dark:text-white mb-8 text-lg underline decoration-violet-500 decoration-2 underline-offset-8">Platform</h4>
                        <ul className="space-y-5 text-zinc-600 dark:text-zinc-400 font-medium">
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Automated RCA</Link></li>
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Predictive Alerts</Link></li>
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Integrations</Link></li>
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">API Docs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-zinc-900 dark:text-white mb-8 text-lg underline decoration-violet-500 decoration-2 underline-offset-8">Company</h4>
                        <ul className="space-y-5 text-zinc-600 dark:text-zinc-400 font-medium">
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Our Vision</Link></li>
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Security (SOC2)</Link></li>
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Case Studies</Link></li>
                            <li><Link href="#" className="hover:text-violet-600 transition-colors">Status Page</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-zinc-900 dark:text-white mb-8 text-lg underline decoration-violet-500 decoration-2 underline-offset-8">Neural Digest</h4>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-8 text-sm italic">Get weekly insights on system reliability and AI advancements.</p>
                        <form className="space-y-4">
                            <input
                                type="email"
                                placeholder="vitaly@enterprise.com"
                                className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all dark:text-white placeholder:text-zinc-500"
                            />
                            <button className="w-full bg-violet-600 text-white font-bold py-4 rounded-2xl hover:bg-violet-700 transition-all shadow-lg active:scale-[0.98]">
                                Signal In
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-12 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500 text-sm font-medium">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>All Systems Operational</span>
                    </div>
                    <p>© {new Date().getFullYear()} RootCause AI Inc. Carbon Neutral 🌿</p>
                    <div className="flex gap-10">
                        <Link href="#" className="hover:text-violet-600 transition-colors">Privacy Infrastructure</Link>
                        <Link href="#" className="hover:text-violet-600 transition-colors">Terms of Compute</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
