import { createClient } from "@/lib/supabase/server";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";
import AddBookmarkForm from "@/components/AddBookmarkForm";
import BookmarkList from "@/components/BookmarkList";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      {!user ? (
        // Landing Page
        <div className="min-h-screen bg-[#f7f6f8] font-display text-[#140e1b] selection:bg-primary/30">
          {/* Background Mesh Layer */}
          <div className="fixed inset-0 -z-10" style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, rgba(143, 51, 235, 0.15) 0px, transparent 50%),
              radial-gradient(at 100% 0%, rgba(255, 105, 180, 0.1) 0px, transparent 50%),
              radial-gradient(at 100% 100%, rgba(255, 165, 0, 0.1) 0px, transparent 50%),
              radial-gradient(at 0% 100%, rgba(143, 51, 235, 0.1) 0px, transparent 50%)
            `
          }}></div>

          <div className="relative flex min-h-screen flex-col items-center">
            {/* Top Navigation Bar */}
            <header className="sticky top-6 z-50 w-full max-w-7xl px-6">
              <nav className="flex items-center justify-between px-8 py-4 rounded-full shadow-sm bg-white/40 backdrop-blur-xl border border-white/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8f33eb] text-white shadow-lg shadow-[#8f33eb]/30">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <span className="text-xl font-bold tracking-tight">GlassMark</span>
                </div>
                <div className="hidden md:flex items-center gap-10">
                  <a className="text-sm font-semibold text-[#140e1b]/70 hover:text-[#8f33eb] transition-colors" href="#">Features</a>
                  <a className="text-sm font-semibold text-[#140e1b]/70 hover:text-[#8f33eb] transition-colors" href="#">Pricing</a>
                  <a className="text-sm font-semibold text-[#140e1b]/70 hover:text-[#8f33eb] transition-colors" href="#">Extension</a>
                </div>
                <div className="flex items-center gap-4">
                  <LoginButton />
                </div>
              </nav>
            </header>

            <main className="w-full max-w-7xl px-6">
              {/* Hero Section */}
              <section className="flex flex-col items-center text-center py-24 md:py-32 gap-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#8f33eb]/10 px-4 py-1.5 text-[#8f33eb] text-xs font-bold uppercase tracking-widest ring-1 ring-inset ring-[#8f33eb]/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8f33eb] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8f33eb]"></span>
                  </span>
                  Now with AI-Powered Tagging
                </div>

                <div className="max-w-4xl space-y-6">
                  <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                    Organize your digital world with{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8f33eb] to-pink-500">
                      absolute clarity.
                    </span>
                  </h1>
                  <p className="mx-auto max-w-2xl text-lg md:text-xl text-[#140e1b]/60 font-medium leading-relaxed">
                    The smartest way to manage your links. Experience a modern glassmorphism aesthetic that makes bookmarking feel like second nature.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                  <LoginButton />
                  <button className="w-full sm:w-auto bg-white/60 backdrop-blur-sm border border-white/70 px-8 py-4 rounded-full text-lg font-bold text-[#140e1b] flex items-center justify-center gap-2 hover:bg-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    Watch Demo
                  </button>
                </div>

                {/* Hero Visual - Dashboard Preview */}
              <div className="relative w-full max-w-6xl mt-16 group">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#8f33eb] via-pink-500 to-orange-400 rounded-[3rem] blur-3xl opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                
                {/* Main container */}
                <div className="relative bg-white/50 backdrop-blur-2xl border border-white/60 rounded-[3rem] overflow-hidden shadow-2xl p-8 md:p-12">
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-[#8f33eb]/5"></div>
                  
                  {/* Content */}
                  <div className="relative space-y-6">
                    {/* Header bar mockup */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8f33eb] to-[#c188ff] flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                        </div>
                        <div className="text-left">
                          <h4 className="text-sm font-bold text-[#140e1b]">Your Dashboard</h4>
                          <p className="text-xs text-[#734d99]">42 bookmarks saved</p>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-400"></div>
                        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      </div>
                    </div>

                    {/* Grid of bookmark cards mockup */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {/* Card 1 - Animated */}
                      <div className="bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group/card">
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                          </div>
                          <div className="w-6 h-6 rounded-full bg-white/50 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                            <svg className="w-3 h-3 text-[#734d99]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <div className="h-2 bg-[#8f33eb]/20 rounded-full mb-2"></div>
                        <div className="h-2 bg-[#734d99]/10 rounded-full w-3/4"></div>
                      </div>

                      {/* Card 2 */}
                      <div className="bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group/card">
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div className="w-6 h-6 rounded-full bg-white/50 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                            <svg className="w-3 h-3 text-[#734d99]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <div className="h-2 bg-pink-500/20 rounded-full mb-2"></div>
                        <div className="h-2 bg-[#734d99]/10 rounded-full w-2/3"></div>
                      </div>

                      {/* Card 3 */}
                      <div className="bg-white/70 backdrop-blur-xl border border-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group/card sm:col-span-2 lg:col-span-1">
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                          </div>
                          <div className="w-6 h-6 rounded-full bg-white/50 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                            <svg className="w-3 h-3 text-[#734d99]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <div className="h-2 bg-orange-500/20 rounded-full mb-2"></div>
                        <div className="h-2 bg-[#734d99]/10 rounded-full w-4/5"></div>
                      </div>
                    </div>

                    {/* Feature badges floating */}
                    <div className="flex flex-wrap gap-3 justify-center pt-4">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80 shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs font-bold text-[#140e1b]">Real-time Sync</span>
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80 shadow-sm">
                        <svg className="w-3 h-3 text-[#8f33eb]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        <span className="text-xs font-bold text-[#140e1b]">Auto-organized</span>
                      </div>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80 shadow-sm">
                        <svg className="w-3 h-3 text-[#8f33eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <span className="text-xs font-bold text-[#140e1b]">Encrypted</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements for depth */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-[#8f33eb]/20 to-pink-500/20 rounded-2xl blur-2xl animate-pulse hidden lg:block"></div>
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-pink-500/20 to-orange-400/20 rounded-2xl blur-2xl animate-pulse hidden lg:block" style={{ animationDelay: '1s' }}></div>
              </div>
              </section>

              {/* Features Grid */}
              <section className="py-24 border-t border-[#8f33eb]/5">
                <div className="flex flex-col items-center text-center mb-16 gap-4">
                  <h2 className="text-3xl md:text-5xl font-black tracking-tight">Experience the Future</h2>
                  <p className="text-[#140e1b]/60 max-w-xl font-medium">Designed for speed, security, and simplicity with a premium frosted glass interface.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Feature 1 */}
                  <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-10 rounded-3xl hover:shadow-2xl hover:shadow-[#8f33eb]/10 transition-all group">
                    <div className="mb-8 flex w-14 h-14 items-center justify-center rounded-2xl bg-[#8f33eb]/10 text-[#8f33eb] transition-transform group-hover:scale-110 group-hover:rotate-3">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <h3 className="mb-4 text-2xl font-bold">Secure</h3>
                    <p className="text-[#140e1b]/60 leading-relaxed font-medium">
                      Your data is encrypted with enterprise-grade security protocols. Private bookmarks stay private, guaranteed.
                    </p>
                  </div>

                  {/* Feature 2 */}
                  <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-10 rounded-3xl hover:shadow-2xl hover:shadow-[#8f33eb]/10 transition-all group">
                    <div className="mb-8 flex w-14 h-14 items-center justify-center rounded-2xl bg-pink-500/10 text-pink-500 transition-transform group-hover:scale-110 group-hover:-rotate-3">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h3 className="mb-4 text-2xl font-bold">Real-time</h3>
                    <p className="text-[#140e1b]/60 leading-relaxed font-medium">
                      Instant sync across all your devices the moment you save a link. No manual refreshing ever required.
                    </p>
                  </div>

                  {/* Feature 3 */}
                  <div className="bg-white/60 backdrop-blur-xl border border-white/80 p-10 rounded-3xl hover:shadow-2xl hover:shadow-[#8f33eb]/10 transition-all group">
                    <div className="mb-8 flex w-14 h-14 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500 transition-transform group-hover:scale-110 group-hover:rotate-3">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                    </div>
                    <h3 className="mb-4 text-2xl font-bold">Simple</h3>
                    <p className="text-[#140e1b]/60 leading-relaxed font-medium">
                      Save any page with a single click using our extension. No cluttered menus, just pure efficiency.
                    </p>
                  </div>
                </div>
              </section>

              {/* Final CTA Section */}
              <section className="py-24">
                <div className="relative overflow-hidden rounded-[3rem] bg-[#191121] px-8 py-20 text-center text-white">
                  <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 blur-[100px] opacity-30 h-96 w-96 rounded-full bg-[#8f33eb]"></div>
                  <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 blur-[100px] opacity-20 h-96 w-96 rounded-full bg-pink-500"></div>
                  <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">Ready to declutter your browser?</h2>
                    <p className="text-white/60 text-lg font-medium">Join thousands of users organizing their digital lives with GlassMark.</p>
                    <div className="pt-4">
                      <LoginButton />
                      <p className="mt-4 text-sm text-white/40">No credit card required. Free to use.</p>
                    </div>
                  </div>
                </div>
              </section>
            </main>

            {/* Footer */}
            <footer className="w-full max-w-7xl px-6 py-12 border-t border-[#8f33eb]/5">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8f33eb] text-white">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold tracking-tight">GlassMark</span>
                </div>
                <div className="text-center">
                  <p className="text-sm text-[#140e1b]/40 font-medium">© 2024 GlassMark. Built with Next.js & Supabase.</p>
                </div>
              </div>
            </footer>
          </div>
        </div>
      ) : (
        // Dashboard
        <div className="bg-[#f7f6f8] font-display text-[#140e1b] min-h-screen relative overflow-x-hidden">
          {/* Decorative Blobs */}
          <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full z-0 opacity-20" style={{
            background: 'radial-gradient(circle, rgba(143, 51, 235, 0.15) 0%, rgba(255, 255, 255, 0) 70%)'
          }}></div>
          <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full z-0 opacity-20" style={{
            background: 'radial-gradient(circle, rgba(143, 51, 235, 0.15) 0%, rgba(255, 255, 255, 0) 70%)'
          }}></div>

          <div className="flex h-screen overflow-hidden relative z-10">
            {/* Sidebar Navigation */}
            <aside className="w-72 bg-white/40 backdrop-blur-xl border-r border-white/20 flex flex-col p-6 h-full">
              <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#8f33eb]/20 bg-gradient-to-br from-[#8f33eb] to-[#c188ff]">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold tracking-tight">GlassMark</h2>
              </div>

              <nav className="flex-1 space-y-2">
                <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#8f33eb] text-white font-semibold transition-all shadow-lg shadow-[#8f33eb]/20" href="#">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span>All Bookmarks</span>
                </a>
                <a className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 text-[#734d99] font-medium transition-all group" href="#">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                  <span>Favorites</span>
                </a>
                <a className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 text-[#734d99] font-medium transition-all group" href="#">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Recent</span>
                </a>

                <div className="pt-6 pb-2 px-4 text-xs font-bold text-[#734d99]/50 uppercase tracking-widest">Collections</div>
                <a className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 text-[#734d99] font-medium transition-all group" href="#">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <span>Work Projects</span>
                </a>
                <a className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 text-[#734d99] font-medium transition-all group" href="#">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <span>Design Inspo</span>
                </a>
              </nav>

              {/* User Widget */}
              <div className="mt-auto bg-white/70 backdrop-blur-xl border border-white/50 p-4 rounded-2xl flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#8f33eb]/10 flex items-center justify-center border border-[#8f33eb]/20 text-[#8f33eb] font-bold">
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <div className="flex flex-col overflow-hidden flex-1">
                    <p className="text-sm font-bold truncate">{user.email}</p>
                    <p className="text-[11px] text-[#734d99] font-medium">Pro Member</p>
                  </div>
                </div>
                <LogoutButton />
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-10">
              {/* Header & Search */}
              <header className="flex items-center justify-between mb-10">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>
                  <p className="text-[#734d99]">Manage and organize all your saved links</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#734d99]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input 
                      className="w-80 h-12 pl-12 pr-4 rounded-full border-none bg-white/70 backdrop-blur-xl focus:ring-2 focus:ring-[#8f33eb]/20 text-sm font-medium placeholder:text-[#734d99]/50 shadow-sm" 
                      placeholder="Search bookmarks..." 
                      type="text"
                    />
                  </div>
                </div>
              </header>

              {/* Add Bookmark Section */}
              <section className="bg-white/70 backdrop-blur-xl border border-white p-8 rounded-3xl mb-10 shadow-xl shadow-[#8f33eb]/5">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-[#8f33eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Quick Save Link
                </h3>
                <AddBookmarkForm userId={user.id} />
              </section>

              {/* Bookmarks List */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-tight">Your Bookmarks</h2>
                <div className="flex bg-white/50 p-1 rounded-full border border-white">
                  <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#8f33eb]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#734d99]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-xl border border-white p-6 rounded-3xl">
                <BookmarkList userId={user.id} />
              </div>
            </main>
          </div>
        </div>
      )}
    </>
  );
}
