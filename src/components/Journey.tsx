"use client";

import { useEffect } from "react";
import portfolioData from "@/data/portfolio.json";
import { DotBackground } from "@/components/ui/background";
import { FadeIn } from "@/components/ui/animations";
import Image from "next/image";
import { getCalApi } from "@calcom/embed-react";

export default function Journey() {
    const { quote, profile } = portfolioData;

    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ namespace: profile.socialLinks.calcom });
            cal("ui", {
                styles: { branding: { brandColor: "#000000" } },
                hideEventTypeDetails: false,
                layout: "month_view",
            });
        })();
    }, [profile.socialLinks.calcom]);

    return (
        <DotBackground>
            <section className="min-h-[40vh] px-6 py-10 relative z-10">
                <div className="max-w-2xl mx-auto">
                    <FadeIn>
                        <div className="mb-20 text-center border-2 border-dotted border-gray-800 rounded-2xl py-16 px-6">
                            <h2 className="text-gray-400 text-2xl mb-8">
                                Hey, you scrolled this far, let's talk.
                            </h2>
                            <button
                                data-cal-namespace={profile.socialLinks.calcom}
                                data-cal-link={profile.socialLinks.calcom}
                                data-cal-config='{"layout":"month_view"}'
                                className="inline-flex items-center gap-3 px-6 py-3 bg-gray-900/50 border border-gray-800 rounded-lg hover:bg-gray-900 hover:border-gray-700 transition-all group"
                            >
                                <div className="w-8 h-8 rounded-full ring-2 ring-gray-800 group-hover:ring-gray-700 overflow-hidden relative">
                                    <Image
                                        src={profile.avatar}
                                        alt={profile.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <span className="text-white font-medium">Get in Touch</span>
                            </button>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="relative border-2 border-dotted border-gray-800 rounded-2xl p-12">
                            <div className="absolute top-8 left-8 opacity-20">
                                <svg className="w-16 h-16 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M6.5 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm5 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm5 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                </svg>
                            </div>
                            <div className="relative z-10">
                                <p className="text-gray-400 text-lg italic leading-relaxed mb-6 text-center">
                                    "{quote.text}"
                                </p>
                                <p className="text-right text-white font-medium">
                                    — {quote.author}
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </DotBackground>
    );
}
