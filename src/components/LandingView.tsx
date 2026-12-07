import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FlaskConical, KeyRound, Layers, MessageSquare, ShieldCheck } from 'lucide-react';
import { AI_TOOLS, CATEGORY_META } from '../shared/tools';
import type { ProviderAccountState, ToolCategoryId } from '../shared/types';
import type { ActiveModalState } from './ModalsContainer';
import { ProviderLogo } from './ProviderLogo';
import type { WorkspacePage } from './Sidebar';
import { ToolIcon } from './ToolIcon';

interface LandingViewProps {
  connectedProviders?: ProviderAccountState[];
  onEnterWorkspace: (page: WorkspacePage, category?: 'all' | ToolCategoryId) => void;
  onOpenTool: (toolId: string) => void;
  onOpenModal: (modal: ActiveModalState) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_architecture_studio_1796622026023.jpg';

export function LandingView({
  connectedProviders = [],
  onEnterWorkspace,
  onOpenTool,
  onOpenModal,
}: LandingViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const featuredTools = AI_TOOLS.filter((t) => t.featured).slice(0, 6);
  const categories = Object.values(CATEGORY_META);

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141413] text-[#1F1E1D] dark:text-[#F3F1EA] relative overflow-x-clip">
      {/* Subtle Ambient Floating Shapes */}
      {!prefersReducedMotion && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
          <motion.div
            animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-32 -right-24 w-[460px] h-[460px] rounded-full bg-[#E8C5B0]/25 dark:bg-[#C25B3A]/10 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -20, 0], y: [0, 22, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[420px] -left-32 w-[400px] h-[400px] rounded-full bg-[#DDD5C7]/35 dark:bg-[#3A352E]/20 blur-3xl"
          />
        </div>
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 dark:bg-[#141413]/90 backdrop-blur border-b border-[#E6E2D8] dark:border-[#2D2B27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-[#1F1E1D] dark:text-[#F3F1EA] whitespace-nowrap shrink-0"
          >
            Cairn
          </a>

          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B6862] dark:text-[#9F9A90]"
          >
            <button
              type="button"
              onClick={() => onEnterWorkspace('chat')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA] transition-colors whitespace-nowrap shrink-0"
            >
              AI Chat
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace('sandbox')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA] transition-colors whitespace-nowrap shrink-0"
            >
              AI Sandbox
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace('dashboard')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA] transition-colors whitespace-nowrap shrink-0"
            >
              AI Tools
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace('api-manager')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA] transition-colors whitespace-nowrap shrink-0"
            >
              API Manager
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onEnterWorkspace('dashboard')}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#C25B3A] hover:bg-[#A94B2D] dark:bg-[#D97757] dark:hover:bg-[#C25B3A] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Open Workspace
          </button>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* Hero */}
        <section className="border-b border-[#E6E2D8] dark:border-[#2D2B27]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-6 flex flex-col justify-center"
              >
                <p className="text-xs font-medium text-[#C25B3A] dark:text-[#D97757] mb-4">
                  Multi-Model AI Workspace · 31 Specialized Tools
                </p>
                <h1
                  className="font-serif font-medium tracking-tight text-[#1F1E1D] dark:text-[#F3F1EA] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.65rem)', textWrap: 'balance' }}
                >
                  Write, test, and ship across your connected AI models.
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#6B6862] dark:text-[#9F9A90] leading-relaxed max-w-xl">
                  Connect any verified AI provider API key with encrypted server-side storage. Test
                  prompts in the AI Sandbox and run 31 dedicated tools from one calm workspace.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onEnterWorkspace('dashboard')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#C25B3A] hover:bg-[#A94B2D] dark:bg-[#D97757] dark:hover:bg-[#C25B3A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnterWorkspace('chat')}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#1F1E1D] dark:text-[#F3F1EA] bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] hover:border-[#C25B3A]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4 text-[#C25B3A] dark:text-[#D97757]" />
                    Open AI Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnterWorkspace('sandbox')}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#1F1E1D] dark:text-[#F3F1EA] bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] hover:border-[#C25B3A]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <FlaskConical className="w-4 h-4 text-[#C25B3A] dark:text-[#D97757]" />
                    AI Sandbox
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="lg:col-span-6"
              >
                <div className="h-full min-h-[260px] lg:min-h-[390px] rounded-2xl overflow-hidden border border-[#E6E2D8] dark:border-[#2D2B27] bg-[#F4F2EC] dark:bg-[#1F1E1C] shadow-sm">
                  {!imgFailed ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Product creators and engineers working inside a sunlit modern workspace"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <Layers className="w-10 h-10 text-[#C25B3A] mb-3" />
                      <p className="text-sm font-medium">Cairn AI Platform</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Connected Provider Ecosystem Bar — STRICTLY connected providers only */}
            <div className="mt-12 pt-8 border-t border-[#E6E2D8] dark:border-[#2D2B27]">
              {connectedProviders.length > 0 ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#6B6862] dark:text-[#9F9A90]">
                      Connected AI Providers ({connectedProviders.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => onEnterWorkspace('api-manager')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C25B3A] dark:text-[#D97757] hover:underline"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      Manage Keys in API Manager
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                    {connectedProviders.map((provider) => (
                      <button
                        key={provider.providerId}
                        type="button"
                        onClick={() => onEnterWorkspace('api-manager')}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] hover:border-[#C25B3A]/60 transition-colors text-left"
                      >
                        <ProviderLogo
                          providerId={provider.providerId}
                          className="w-4 h-4 text-[#C25B3A] dark:text-[#D97757] shrink-0"
                        />
                        <span className="text-xs font-medium truncate">
                          {provider.providerLabel || provider.providerId}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-[#1F1E1D] dark:text-[#F3F1EA]">
                      Connect an AI provider API key to activate models
                    </p>
                    <p className="text-xs text-[#6B6862] dark:text-[#9F9A90] mt-0.5">
                      Paste a single API key in API Manager to verify and unlock live AI tools,
                      chat, and sandbox testing.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnterWorkspace('api-manager')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#C25B3A] hover:bg-[#A94B2D] dark:bg-[#D97757] dark:hover:bg-[#C25B3A] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    Connect AI API
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 border-b border-[#E6E2D8] dark:border-[#2D2B27]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="font-serif text-3xl font-medium tracking-tight">
                  Five focused tool suites
                </h2>
                <p className="mt-2 text-sm text-[#6B6862] dark:text-[#9F9A90]">
                  Run any writing, social, productivity, or utility tool with your chosen provider
                  and model.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkspace('explore', 'all')}
                className="text-sm font-medium text-[#C25B3A] dark:text-[#D97757] hover:underline"
              >
                Browse full directory
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categories.map((cat, idx) => {
                const count = AI_TOOLS.filter((t) => t.category === cat.id).length;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    onClick={() => onEnterWorkspace('explore', cat.id)}
                    className="text-left bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] hover:border-[#C25B3A]/70 rounded-xl p-6 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs text-[#6B6862] dark:text-[#9F9A90] mb-2">
                        {String(idx + 1).padStart(2, '0')}. {count}{' '}
                        {count === 1 ? 'tool' : 'tools'}
                      </p>
                      <h3 className="font-display text-lg font-semibold">{cat.label}</h3>
                      <p className="mt-2 text-sm text-[#6B6862] dark:text-[#9F9A90] leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C25B3A] dark:text-[#D97757]">
                      Open {cat.label}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </motion.button>
                );
              })}

              <div className="bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B6862] dark:text-[#9F9A90] mb-2">
                    <ShieldCheck className="w-4 h-4 text-[#C25B3A] dark:text-[#D97757]" />
                    <span>Encrypted Key Vault</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold">
                    Server-Isolated Credentials
                  </h3>
                  <p className="mt-2 text-sm text-[#6B6862] dark:text-[#9F9A90] leading-relaxed">
                    All provider keys stay encrypted on the server or in memory-only sessions—never
                    stored in browser storage or returned to the UI.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace('api-manager')}
                  className="mt-5 self-start text-xs font-medium text-[#C25B3A] dark:text-[#D97757] hover:underline"
                >
                  Open API Manager
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Tools Preview */}
        <section className="py-16 bg-white/70 dark:bg-[#1A1917]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-medium tracking-tight mb-8">
              Popular workspaces
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredTools.map((tool) => (
                <motion.button
                  key={tool.id}
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  onClick={() => onOpenTool(tool.id)}
                  className="text-left bg-[#FAF9F5] dark:bg-[#141413] border border-[#E6E2D8] dark:border-[#2D2B27] hover:border-[#C25B3A]/70 rounded-xl p-5 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-[#1F1E1C] border border-[#E6E2D8] dark:border-[#2D2B27] flex items-center justify-center text-[#C25B3A] dark:text-[#D97757]">
                      <ToolIcon name={tool.iconName} />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold">{tool.name}</h3>
                      <p className="text-xs text-[#6B6862] dark:text-[#9F9A90]">
                        {CATEGORY_META[tool.category].label}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-[#6B6862] dark:text-[#9F9A90] leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E6E2D8] dark:border-[#2D2B27] py-8 bg-[#FAF9F5] dark:bg-[#141413]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6862] dark:text-[#9F9A90]">
          <span>Cairn · Multi-Model AI Workspace</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'login' })}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA]"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace('sandbox')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA]"
            >
              AI Sandbox
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace('api-manager')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA]"
            >
              API Manager
            </button>
            <button
              type="button"
              onClick={() => onEnterWorkspace('settings')}
              className="hover:text-[#1F1E1D] dark:hover:text-[#F3F1EA]"
            >
              Settings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
