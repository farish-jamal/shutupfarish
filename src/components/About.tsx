"use client";

import portfolioData from "@/data/portfolio.json";
import useSWR from "swr";
import Image from "next/image";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function About() {
    const { profile } = portfolioData;

    const { data: githubData } = useSWR("/api/github", fetcher, {
        refreshInterval: 3600000,
    });

    const contributions = githubData?.contributions || [];

    const getContributionColor = (level: number) => {
        const colors = [
            "bg-gray-800/30",
            "bg-green-900/40",
            "bg-green-700/60",
            "bg-green-500/80",
            "bg-green-400",
        ];
        return colors[level];
    };

    return (
        <section className="w-full h-auto px-6 py-10">
            <div className="max-w-2xl mx-auto">
                <div className="mb-12">
                    <p className="text-gray-500 text-sm mb-2">About</p>
                    <h2 className="text-4xl font-bold text-white">Me</h2>
                </div>
                <div className="bg-gray-900/30 rounded-2xl border border-gray-800/50 p-8 mb-12">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="flex-shrink-0">
                            <div className="w-48 h-48 rounded-2xl overflow-hidden relative">
                                <Image
                                    src={profile.avatar}
                                    alt={profile.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white mb-4">
                                {profile.name}
                            </h3>
                            <p className="text-gray-400 leading-relaxed mb-6">{profile.bio}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900/30 rounded-2xl border border-gray-800/50 p-8">
                    <h3 className="text-2xl font-bold text-white mb-2">GitHub Activity</h3>
                    <p className="text-gray-400 text-sm mb-6">
                        {profile.github}'s coding journey over the past year
                    </p>

                    <div className="mb-6 flex flex-wrap items-center gap-4 text-sm">
                        <span className="text-gray-400">
                            Total: <span className="text-white font-semibold">{githubData?.totalContributions || 0} contributions</span>
                        </span>
                        <span className="flex items-center gap-2 text-gray-400">
                            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                            Online
                        </span>
                    </div>

                    <div className="overflow-x-auto">
                        <div className="inline-block min-w-full">
                            <div className="flex mb-2 text-xs text-gray-500 ml-6">
                                {["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"].map(
                                    (month, i) => (
                                        <span
                                            key={month}
                                            className="flex-shrink-0"
                                            style={{ width: `${100 / 12}%` }}
                                        >
                                            {month}
                                        </span>
                                    )
                                )}
                            </div>

                            <div className="flex gap-1">
                                <div className="flex flex-col gap-1 text-xs text-gray-500 justify-around pr-2">
                                    <span>Sun</span>
                                    <span>Mon</span>
                                    <span>Tue</span>
                                    <span>Wed</span>
                                    <span>Thu</span>
                                    <span>Fri</span>
                                    <span>Sat</span>
                                </div>

                                <div className="flex gap-1 flex-1">
                                    {Array.from({ length: 53 }).map((_, weekIndex) => (
                                        <div key={weekIndex} className="flex flex-col gap-1">
                                            {Array.from({ length: 7 }).map((_, dayIndex) => {
                                                const contribution = contributions.find(
                                                    (c: any) => c.week === weekIndex && c.day === dayIndex
                                                );
                                                return (
                                                    <div
                                                        key={`${weekIndex}-${dayIndex}`}
                                                        className={`w-3 h-3 rounded-sm ${contribution
                                                            ? getContributionColor(contribution.level)
                                                            : "bg-gray-800/30"
                                                            } hover:ring-1 hover:ring-gray-600 transition-all cursor-pointer`}
                                                        title={contribution?.date ? `${contribution.date}: ${contribution.count} contributions` : `Week ${weekIndex}, Day ${dayIndex}`}
                                                    />
                                                );
                                            })}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
                                <span>Less</span>
                                <div className="flex gap-1">
                                    {[0, 1, 2, 3, 4].map((level) => (
                                        <div
                                            key={level}
                                            className={`w-3 h-3 rounded-sm ${getContributionColor(level)}`}
                                        />
                                    ))}
                                </div>
                                <span>More</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
