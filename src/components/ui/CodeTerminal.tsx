import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Copy, Check, Terminal, ShieldCheck, Database, Cpu } from 'lucide-react'
import { cn } from '../../lib/utils'

type CodeTab = {
  id: string
  label: string
  icon: React.ElementType
  language: string
  filename: string
  code: string
}

const TABS: CodeTab[] = [
  {
    id: 'api',
    label: 'Express API Server',
    icon: Terminal,
    language: 'typescript',
    filename: 'server.ts',
    code: `import express from 'express';
import { authenticate, rateLimiter } from './middleware';

const app = express();
app.use(express.json());

// Production SaaS API Endpoint
app.post('/api/v1/reseller/subscriptions', authenticate, rateLimiter, async (req, res) => {
  const { planId, quantity, resellerId } = req.body;
  const result = await subscriptionService.createBulkSubscription({
    planId,
    quantity,
    resellerId,
  });
  return res.status(201).json({ success: true, data: result });
});`,
  },
  {
    id: 'mongodb',
    label: 'MongoDB Pipeline',
    icon: Database,
    language: 'javascript',
    filename: 'analytics.aggregation.js',
    code: `// Optimized Aggregation Pipeline (Cut Latency by ~60%)
const getResellerAnalytics = async (resellerId) => {
  return await Subscription.aggregate([
    { $match: { resellerId: new ObjectId(resellerId), status: 'active' } },
    { $group: {
        _id: '$planType',
        totalMRR: { $sum: '$monthlyPrice' },
        activeSubscribers: { $sum: 1 }
      }
    },
    { $sort: { totalMRR: -1 } }
  ]).hint({ resellerId: 1, status: 1 }); // Indexed Compound Lookup
};`,
  },
  {
    id: 'mcp',
    label: 'MCP Integration Gateway',
    icon: Cpu,
    language: 'typescript',
    filename: 'mcp-adapter.ts',
    code: `// Model Context Protocol (MCP) Agent Bridge
export class MCPGatewayAdapter {
  async executeToolCall(agentId: string, toolName: string, payload: unknown) {
    // Enforce Policy & Token Bucket Rate Limiting
    await policyEngine.authorize(agentId, toolName);
    const rateLimitOk = await rateLimiter.consumeToken(agentId);
    if (!rateLimitOk) throw new Error('Rate limit exceeded');

    // Route Tool Call to External System
    return await toolRegistry.invoke(toolName, payload);
  }
}`,
  },
]

export function CodeTerminal() {
  const [activeTab, setActiveTab] = useState<string>('api')
  const [copied, setCopied] = useState<boolean>(false)

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0]

  const handleCopy = () => {
    navigator.clipboard.writeText(currentTab.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full rounded-2xl border border-white/15 bg-depth-900/90 shadow-2xl backdrop-blur-xl overflow-hidden">
      {/* Window Controls & Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-xs text-white/40">
            {currentTab.filename}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          title="Copy code"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-signal-400" />
              <span className="text-signal-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-2 border-b border-white/10 bg-black/30 overflow-x-auto scrollbar-none">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = tab.id === activeTab
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 shrink-0',
                isActive
                  ? 'bg-signal-500/15 text-signal-300 border border-signal-500/30 shadow-sm'
                  : 'text-white/40 hover:text-white/80 hover:bg-white/5 border border-transparent'
              )}
            >
              <Icon className={cn('w-3.5 h-3.5', isActive ? 'text-signal-400' : 'text-white/40')} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Code Viewer */}
      <div className="p-5 font-mono text-xs leading-relaxed text-slate-200 overflow-x-auto min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.pre
            key={currentTab.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            <code>
              {currentTab.code.split('\n').map((line, i) => (
                <div key={i} className="table-row">
                  <span className="table-cell pr-4 text-white/20 select-none text-right w-6">
                    {i + 1}
                  </span>
                  <span className="table-cell">
                    {formatCodeLine(line)}
                  </span>
                </div>
              ))}
            </code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Footer / Status bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-white/10 bg-white/[0.02] text-[10px] font-mono text-white/40">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-signal-400" />
          Production Verified Code
        </span>
        <span className="text-signal-400">Node.js v20.x · Express · MongoDB</span>
      </div>
    </div>
  )
}

function formatCodeLine(line: string) {
  // Highlight basic syntax strings, keywords, comments
  if (line.trim().startsWith('//')) {
    return <span className="text-emerald-400/70 italic">{line}</span>
  }
  return (
    <span>
      {line.split(/(\b(?:const|let|var|import|from|export|class|async|await|return|if|throw|new|try|catch)\b)/g).map((part, idx) => {
        if (/^(const|let|var|import|from|export|class|async|await|return|if|throw|new|try|catch)$/.test(part)) {
          return <span key={idx} className="text-purple-400 font-semibold">{part}</span>
        }
        if (part.includes("'") || part.includes('"') || part.includes('`')) {
          return <span key={idx} className="text-amber-300">{part}</span>
        }
        return part
      })}
    </span>
  )
}
