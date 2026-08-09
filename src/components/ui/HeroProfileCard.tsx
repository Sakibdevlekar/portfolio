import { motion } from 'framer-motion'
import {
  Server,
  Database,
  TrendingUp,
  MapPin,
  Sparkles,
  Network,
} from 'lucide-react'
import { identity } from '../../data/portfolio.data'

export function HeroProfileCard() {
  return (
    <div className="w-full relative">
      {/* Main Premium Card Container */}
      <div className="relative rounded-2xl bg-white dark:bg-[#161A1D] border border-[#E2E3E5] dark:border-[#2A3238] shadow-sm dark:shadow-2xl p-8 overflow-hidden">
        
        {/* Subtle Top Inner Shadow for depth */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none box-border border border-white/10 dark:border-white/5 mix-blend-overlay" />

        {/* Top Header: Developer Identity Badge */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#E2E3E5] dark:border-[#2A3238]">
          <div className="flex items-center gap-4">
            {/* Avatar Pill */}
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-[#195EFF] flex items-center justify-center font-display font-bold text-white text-xl shadow-[0_0_20px_rgba(25,94,255,0.3)]">
                SD
              </div>
              <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#D8FD49] border-2 border-white dark:border-[#161A1D]" />
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-display font-bold text-xl text-[#161A1D] dark:text-[#F6F6F4]">
                  {identity.name}
                </h3>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wide bg-[rgba(25,94,255,0.1)] text-[#195EFF]">
                  Backend Engineer
                </span>
              </div>
              <p className="text-sm text-[#55575A] dark:text-[#A6A7AB] flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#195EFF]" />
                {identity.location} · Bluebash
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F6F6F4] dark:bg-[#1D2226] border border-[#E2E3E5] dark:border-[#2A3238] text-xs font-mono text-[#33363A] dark:text-[#E2E3E5]">
            <Sparkles className="w-4 h-4 text-[#D8FD49]" />
            3+ Yrs Exp
          </div>
        </div>

        {/* Center: Key Impact Stats Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 py-8 border-b border-[#E2E3E5] dark:border-[#2A3238]">
          
          {/* Stat 1 */}
          <motion.div
            whileHover={{ y: -2 }}
            className="p-5 rounded-2xl bg-[#F6F6F4] dark:bg-[#1D2226] border border-transparent hover:border-[#E2E3E5] dark:hover:border-[#3A444C] transition-all group"
          >
            <div className="flex items-center justify-between text-[#8C8D91] text-xs font-medium mb-3">
              <span>API Latency</span>
              <TrendingUp className="w-4 h-4 text-[#195EFF]" />
            </div>
            <p className="font-display font-bold text-3xl text-[#161A1D] dark:text-[#F6F6F4] group-hover:text-[#195EFF] transition-colors">
              60% <span className="text-lg text-[#8C8D91] font-normal">Cut</span>
            </p>
            <p className="text-[11px] text-[#55575A] dark:text-[#A6A7AB] mt-1.5 leading-relaxed">
              Via complex MongoDB aggregation pipelines
            </p>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            whileHover={{ y: -2 }}
            className="p-5 rounded-2xl bg-[#F6F6F4] dark:bg-[#1D2226] border border-transparent hover:border-[#E2E3E5] dark:hover:border-[#3A444C] transition-all group"
          >
            <div className="flex items-center justify-between text-[#8C8D91] text-xs font-medium mb-3">
              <span>Infrastructure</span>
              <Network className="w-4 h-4 text-[#195EFF]" />
            </div>
            <p className="font-display font-bold text-3xl text-[#161A1D] dark:text-[#F6F6F4] group-hover:text-[#195EFF] transition-colors">
              1.5k+ <span className="text-lg text-[#8C8D91] font-normal">Proxies</span>
            </p>
            <p className="text-[11px] text-[#55575A] dark:text-[#A6A7AB] mt-1.5 leading-relaxed">
              Monitored real-time across 15+ global locations
            </p>
          </motion.div>

        </div>

        {/* Bottom: Core Expertise Highlights */}
        <div className="relative z-10 pt-8">
          <p className="text-xs font-mono font-semibold tracking-wider text-[#8C8D91] mb-4">
            CORE CAPABILITIES
          </p>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F6F6F4] dark:hover:bg-[#1D2226] transition-colors">
              <div className="p-2 rounded-lg bg-[rgba(25,94,255,0.1)] text-[#195EFF]">
                <Server className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-[#33363A] dark:text-[#E2E3E5]">
                High-Throughput Node.js & Express REST APIs
              </span>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#F6F6F4] dark:hover:bg-[#1D2226] transition-colors">
              <div className="p-2 rounded-lg bg-[rgba(216,253,73,0.1)] text-[#161A1D] dark:text-[#D8FD49]">
                <Database className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-[#33363A] dark:text-[#E2E3E5]">
                MongoDB & SQL Database Architecture & Indexing
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
