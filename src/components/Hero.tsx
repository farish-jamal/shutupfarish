"use client";

import Image from "next/image";
import portfolioData from "@/data/portfolio.json";

import { GridBackground } from "@/components/ui/background";
import { FadeIn } from "@/components/ui/animations";
import { useEffect, useState } from "react";
import { getCalApi } from "@calcom/embed-react";
import {
    SiExpress,
    SiReact,
    SiTypescript,
    SiRedis,
    SiNodedotjs,
    SiMongodb,
    SiYoutube,
} from "react-icons/si";

const PLAYLIST = [
    { title: "Kal Chaudhvi Ki Raat", artist: "Jagjit Singh", url: "https://music.youtube.com/watch?v=cvLavGNYtX8&si=LTIhYKxsV9mEEmWE" },
    { title: "Sanun Nahar Wale Pool", artist: "Noor Jehan", url: "https://music.youtube.com/watch?v=jMNllny2noo" },
    { title: "Aaye Kuch Abr", artist: "Mehdi Hassan", url: "https://music.youtube.com/watch?v=9NRGE8mStqI" },
    { title: "Kiya Hai Pyar Jise Humne Zindagi", artist: "Jagjit Singh & Chitra Singh", url: "https://music.youtube.com/watch?v=LMrOopzs90M" },
];

const techIcons = {
    "Express.js": { icon: SiExpress, color: "#ffffff" },
    "React.js": { icon: SiReact, color: "#61DAFB" },
    "TypeScript": { icon: SiTypescript, color: "#3178C6" },
    "Redis": { icon: SiRedis, color: "#DC382D" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    "MongoDB": { icon: SiMongodb, color: "#47A248" },
};

export default function Hero() {
    const { profile } = portfolioData;
    const [currentSong, setCurrentSong] = useState(PLAYLIST[0]);

    useEffect(() => {
        setCurrentSong(PLAYLIST[Math.floor(Math.random() * PLAYLIST.length)]);
    }, []);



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
        <GridBackground>
            <section className="w-full h-auto flex items-center justify-center px-6 pt-16 pb-8 relative z-10">
                <div className="max-w-2xl w-full">
                    <FadeIn delay={0.1}>
                        <div className="mb-10">
                            <div className="w-20 h-20 rounded-full ring-4 ring-gray-900 overflow-hidden relative">
                                <Image
                                    src={profile.avatar}
                                    alt={profile.name}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                            Hi, I'm Farish Jamal —{" "}
                            <span className="text-gray-500">Full Stack Developer</span>
                        </h1>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <div className="text-gray-400 text-lg mb-6 leading-loose space-y-4">
                            <p>
                                I build production-ready applications using{" "}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-900/80 border border-gray-800 rounded-md text-sm font-medium text-white mx-1 translate-y-0.5">
                                    <SiExpress className="w-4 h-4" style={{ color: techIcons["Express.js"].color }} />
                                    Express.js
                                </span>
                                ,{" "}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-900/80 border border-gray-800 rounded-md text-sm font-medium text-white mx-1 translate-y-0.5">
                                    <SiReact className="w-4 h-4" style={{ color: techIcons["React.js"].color }} />
                                    React.js
                                </span>
                                ,{" "}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-900/80 border border-gray-800 rounded-md text-sm font-medium text-white mx-1 translate-y-0.5">
                                    <SiTypescript className="w-4 h-4" style={{ color: techIcons["TypeScript"].color }} />
                                    TypeScript
                                </span>
                                ,{" "}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-900/80 border border-gray-800 rounded-md text-sm font-medium text-white mx-1 translate-y-0.5">
                                    <SiRedis className="w-4 h-4" style={{ color: techIcons["Redis"].color }} />
                                    Redis
                                </span>
                                ,{" "}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-900/80 border border-gray-800 rounded-md text-sm font-medium text-white mx-1 translate-y-0.5">
                                    <SiNodedotjs className="w-4 h-4" style={{ color: techIcons["Node.js"].color }} />
                                    Node.js
                                </span>{" "}
                                and{" "}
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-900/80 border border-gray-800 rounded-md text-sm font-medium text-white mx-1 translate-y-0.5">
                                    <SiMongodb className="w-4 h-4" style={{ color: techIcons["MongoDB"].color }} />
                                    MongoDB
                                </span>
                                . Exploring Generative AI through{" "}
                                <span className="font-semibold text-white">LLM-powered applications</span> and{" "}
                                <span className="font-semibold text-white">RAG-based systems</span> and creating solutions that solve real-world problems.
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.4}>
                        <div className="flex items-center gap-3 mb-10">
                            <a
                                href="https://drive.google.com/file/d/14aIXh3b8fDTIPW5YPUXwDhbtSThVm2aJ/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-colors text-sm"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                                Resume / CV
                            </a>
                            <button
                                data-cal-namespace={profile.socialLinks.calcom}
                                data-cal-link={profile.socialLinks.calcom}
                                data-cal-config='{"layout":"month_view"}'
                                className="flex items-center gap-2 px-5 py-2.5 border border-gray-700 rounded-lg font-medium text-white hover:bg-gray-900 hover:border-gray-600 transition-colors text-sm"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                    />
                                </svg>
                                Get in touch
                            </button>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.6}>
                        <div className="flex items-center gap-3 mb-12">
                            <a
                                href={profile.socialLinks.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 text-gray-500 hover:text-white hover:bg-gray-900 rounded-lg transition-colors"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a
                                href={profile.socialLinks.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 text-gray-500 hover:text-white hover:bg-gray-900 rounded-lg transition-colors"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a
                                href={profile.socialLinks.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 text-gray-500 hover:text-white hover:bg-gray-900 rounded-lg transition-colors"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        fillRule="evenodd"
                                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </a>
                            <a
                                href={profile.socialLinks.email}
                                className="p-2 text-gray-500 hover:text-white hover:bg-gray-900 rounded-lg transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </a>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.8}>
                        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-4 w-full max-w-md hover:bg-white/10 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-red-600 to-black flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform duration-500">
                                    <SiYoutube className="text-white text-2xl" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-[10px] font-bold tracking-wider text-red-500 uppercase">YouTube Music</span>
                                    </div>
                                    <h3 className="text-white font-medium text-sm truncate leading-none mb-1.5">
                                        {currentSong.title}
                                    </h3>
                                    <p className="text-white/50 text-xs truncate font-medium">
                                        {currentSong.artist}
                                    </p>
                                </div>

                                <a
                                    href={currentSong.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
                                >
                                    <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </a>
                            </div>
                            <div className="mt-4 w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full w-1/3 bg-red-500 rounded-full relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>
        </GridBackground>
    );
}
