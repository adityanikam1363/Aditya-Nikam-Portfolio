import { CloudSun, GitPullRequest, MessageCircle, Mic, PhoneCall, ShoppingBag, Sparkles, TrendingUp } from 'lucide-react';

export default function ProjectVisual({ projectId, title }) {
  if (projectId === 'smart-bharat') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#23272A] p-6 sm:p-8 select-none overflow-hidden">
        {/* Overhead editorial paper-sketch vibe matching Figma work card 1 */}
        <div className="relative w-full max-w-[340px] bg-[#FAF8EF] p-5 border border-[#DDD8C0] text-navy">
          <div className="flex items-center justify-between border-b border-navy/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-navy" />
              <span className="text-[11px] font-semibold tracking-wide uppercase">Smart Bharat</span>
            </div>
            <span className="text-[10px] italic text-olive">EN · HI · MR</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-cream p-3 border border-olive/20">
              <CloudSun className="h-5 w-5 text-olive" strokeWidth={1.7} />
              <p className="mt-2 text-[15px] font-bold leading-none">29°C</p>
              <p className="mt-1 text-[10px] text-navy/70">Local Weather</p>
            </div>
            <div className="bg-lemon p-3 border border-olive/20">
              <Mic className="h-5 w-5 text-navy" strokeWidth={1.7} />
              <p className="mt-2 text-[12px] font-semibold leading-tight">AI Voice Help</p>
              <p className="mt-1 text-[10px] text-navy/70">Regional Audio</p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between bg-navy px-3 py-2 text-cream">
            <span className="text-[10px] tracking-wide">Ask about schemes, news, weather…</span>
            <Sparkles className="h-3.5 w-3.5 text-lemon" />
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 text-[10px] tracking-[0.14em] uppercase text-cream/45">
          Screenshot Placeholder
        </span>
      </div>
    );
  }

  if (projectId === 'smart-donor') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#E4E1CF] p-6 sm:p-8 select-none overflow-hidden">
        <div className="relative w-full max-w-[340px] bg-cream p-5 border border-olive/30 text-navy">
          <div className="flex items-center justify-between border-b border-olive/20 pb-3">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-olive" strokeWidth={1.9} />
              <span className="text-[11px] font-semibold tracking-wide uppercase">WhatsApp + IVR</span>
            </div>
            <PhoneCall className="h-3.5 w-3.5 text-navy" />
          </div>

          <div className="mt-4 space-y-2.5 text-[10px]">
            <div className="w-[82%] bg-lemon px-3 py-2 text-navy border border-olive/15">
              Need O+ donor assistance near Kolhapur?
            </div>
            <div className="ml-auto w-[78%] bg-navy px-3 py-2 text-cream">
              Bot matched 3 verified donors &amp; synced to Sheets.
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-olive/15 pt-2.5 text-[10px] text-olive">
            <span>n8n · Twilio · Gemini API</span>
            <span className="font-semibold text-navy">Live Sync</span>
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 text-[10px] tracking-[0.14em] uppercase text-navy/40">
          Screenshot Placeholder
        </span>
      </div>
    );
  }

  if (projectId === 'shopping-with-ai') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#DCE3E8] p-6 sm:p-8 select-none overflow-hidden">
        {/* Clean laptop-screen editorial vibe matching Figma work card 2 */}
        <div className="relative w-full max-w-[350px] bg-[#FFFFFF] border-2 border-[#343A40] p-4 text-navy">
          <div className="flex items-center justify-between border-b border-navy/10 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-navy/25" />
              <span className="h-2 w-2 rounded-full bg-olive/35" />
              <span className="h-2 w-2 rounded-full bg-lemon-strong" />
            </div>
            <span className="text-[10px] font-medium text-navy/60">shopping-with-ai.vercel.app</span>
            <ShoppingBag className="h-3.5 w-3.5 text-navy" />
          </div>

          <div className="mt-3 flex items-center justify-between bg-cream px-3 py-2 border border-olive/20">
            <span className="text-[10px] text-navy/80">&ldquo;Find running shoes under ₹2,500&rdquo;</span>
            <Mic className="h-3.5 w-3.5 text-olive" />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {[
              { color: 'bg-lemon', label: 'Match 98%' },
              { color: 'bg-[#E9ECC8]', label: 'Match 94%' },
              { color: 'bg-navy/10', label: 'Match 91%' },
            ].map((item) => (
              <div key={item.label} className="border border-navy/10 p-2">
                <div className={`h-8 w-full ${item.color}`} />
                <p className="mt-1.5 text-[9px] font-semibold text-navy">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px]">
            <span className="text-olive">Razorpay Test Checkout</span>
            <span className="bg-navy px-2.5 py-0.5 text-cream font-medium">Cart (2)</span>
          </div>
        </div>
        <span className="absolute bottom-2.5 right-3 text-[10px] tracking-[0.14em] uppercase text-navy/40">
          Screenshot Placeholder
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#03045E] p-6 sm:p-8 select-none overflow-hidden">
      <div className="relative w-full max-w-[340px] bg-cream p-5 text-navy border border-lemon/50">
        <div className="flex items-center justify-between border-b border-navy/15 pb-3">
          <div className="flex items-center gap-2">
            <GitPullRequest className="h-4 w-4 text-navy" strokeWidth={2} />
            <span className="text-[11px] font-semibold uppercase tracking-wide">{title}</span>
          </div>
          <TrendingUp className="h-4 w-4 text-olive" />
        </div>

        <div className="mt-3.5 space-y-2.5">
          {[
            { label: 'good-first-issue · React 19', score: '96%' },
            { label: 'ranking-engine · Spring Boot', score: '92%' },
            { label: 'perf-optimizer · C++', score: '88%' },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between border border-olive/25 bg-lemon/35 px-3 py-2 text-[10px]"
            >
              <span className="font-medium truncate pr-2">{row.label}</span>
              <span className="shrink-0 bg-navy px-1.5 py-0.5 text-cream font-semibold">
                {row.score}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 text-[10px] italic text-olive">
          Personalized Open-Source Ranking
        </div>
      </div>
      <span className="absolute bottom-2.5 right-3 text-[10px] tracking-[0.14em] uppercase text-cream/45">
        Screenshot Placeholder
      </span>
    </div>
  );
}
