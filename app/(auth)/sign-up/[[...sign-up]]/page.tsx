import { SignUp } from "@clerk/nextjs";
import { ArrowUpRight, Globe2, Sparkles } from "lucide-react";

export default function Page() {
    return (
        <main className="min-h-screen bg-white max-w-full overflow-x-hidden">
            <div className="grid min-h-screen lg:grid-cols-2">

                {/* ================= LEFT - SIGN IN ================= */}
                <section className="relative flex min-h-screen items-center justify-center bg-[#fafaf9] px-6 py-12 sm:px-10 lg:px-16 xl:px-24">

                    {/* Logo */}
                    <div className="absolute left-6 top-6 sm:left-10 sm:top-8 lg:left-16 xl:left-24">
                        <div className="flex items-center gap-2.5">
                        </div>
                    </div>

                    {/* Form */}
                    <div className="w-full max-w-md pt-16 lg:pt-0">

                        <div className="mb-8">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 shadow-sm">
                                <Sparkles className="h-3.5 w-3.5 text-neutral-900" />
                                AI-powered travel planning
                            </div>

                            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-neutral-950 sm:text-4xl">
                                Welcome back
                            </h1>

                            <p className="mt-2 text-sm leading-6 text-neutral-500">
                                Sign up to continue planning your next
                                extraordinary journey.
                            </p>
                        </div>

                        <SignUp
                            appearance={{
                                variables: {
                                    colorPrimary: "#111111",
                                    colorBackground: "#ffffff",
                                    borderRadius: "0.75rem",
                                },

                                elements: {
                                    rootBox: "w-full",
                                    card: "w-full max-w-none border-0 bg-transparent shadow-none p-0",

                                    header:
                                        "hidden",

                                    socialButtonsBlock:
                                        "gap-3",

                                    socialButtonsBlockButton:
                                        "h-12 rounded-xl border border-neutral-200 bg-white text-sm font-medium text-neutral-800 shadow-sm transition-all hover:border-neutral-300 hover:bg-neutral-50 hover:shadow",

                                    socialButtonsBlockButtonText:
                                        "font-medium",

                                    dividerRow:
                                        "my-6",

                                    dividerLine:
                                        "bg-neutral-200",

                                    dividerText:
                                        "px-3 text-xs font-medium text-neutral-400",

                                    formFieldLabel:
                                        "mb-2 text-sm font-medium text-neutral-700",

                                    formFieldInput:
                                        "h-12 rounded-xl border border-neutral-200 bg-white px-4 text-sm shadow-sm outline-none transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100",

                                    formFieldInputShowPasswordButton:
                                        "text-neutral-400 hover:text-neutral-700",

                                    formButtonPrimary:
                                        "h-12 rounded-xl bg-neutral-950 text-sm font-medium text-white shadow-sm transition-all hover:bg-neutral-800 hover:shadow-md",

                                    footer:
                                        "mt-6",

                                    footerActionText:
                                        "text-sm text-neutral-500",

                                    footerActionLink:
                                        "font-medium text-neutral-950 hover:text-neutral-600",

                                    identityPreview:
                                        "rounded-xl border border-neutral-200 bg-white",

                                    identityPreviewEditButton:
                                        "text-neutral-950 hover:text-neutral-600",

                                    alert:
                                        "rounded-xl",

                                    formFieldWarning:
                                        "text-xs",

                                    formFieldErrorText:
                                        "text-xs",

                                    footerPages:
                                        "hidden",
                                },
                            }}
                        />

                        <p className="mt-8 text-center text-xs leading-5 text-neutral-400">
                            By continuing, you agree to Wanderly's Terms of
                            Service and Privacy Policy.
                        </p>
                    </div>

                    {/* Bottom copyright */}
                    <div className="absolute bottom-6 left-6 hidden text-xs text-neutral-400 sm:left-10 lg:left-16 xl:left-24 lg:block">
                        © 2026 Wanderly
                    </div>
                </section>


                {/* ================= RIGHT - TRAVEL IMAGE ================= */}
                <section className="relative hidden min-h-screen overflow-hidden lg:block">

                    {/* Image */}
                    <img
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=90"
                        alt="Beautiful mountain landscape"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* Elegant overlays */}
                    <div className="absolute inset-0 bg-black/20" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

                    {/* Top right badge */}
                    <div className="absolute right-8 top-8">
                        <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-xl">
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            Your AI travel companion
                        </div>
                    </div>

                    {/* Main text */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 xl:p-16">

                        <div className="max-w-xl">

                            <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-white/60">
                                Discover more
                            </p>

                            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white xl:text-6xl">
                                The world is
                                <br />
                                <span className="text-white/60">
                                    waiting for you.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-lg text-base leading-7 text-white/70 xl:text-lg">
                                From hidden gems to unforgettable experiences,
                                Wanderly creates personalized journeys around
                                the way you want to travel.
                            </p>

                            {/* Feature */}
                            <div className="mt-10 flex items-center gap-4">

                                <div className="flex -space-x-2">
                                    <div className="h-9 w-9 rounded-full border-2 border-white/40 bg-neutral-300" />
                                    <div className="h-9 w-9 rounded-full border-2 border-white/40 bg-neutral-400" />
                                    <div className="h-9 w-9 rounded-full border-2 border-white/40 bg-neutral-500" />
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Travel smarter
                                    </p>

                                    <p className="text-xs text-white/50">
                                        Plan less. Experience more.
                                    </p>
                                </div>

                                <div className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                                    <ArrowUpRight className="h-4 w-4 text-white" />
                                </div>
                            </div>
                        </div>

                    </div>
                </section>


                {/* ================= MOBILE IMAGE ================= */}
                <section className="relative order-first h-[280px] overflow-hidden lg:hidden">

                    <img
                        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=90"
                        alt="Beautiful mountain landscape"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

                    <div className="absolute left-6 right-6 bottom-6">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                            Wanderly
                        </p>

                        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                            The world is waiting.
                        </h2>
                    </div>
                </section>

            </div>
        </main>
    );
}