"use client";

import portfolioData from "@/data/portfolio.json";
import { FadeInStagger, FadeInItem } from "@/components/ui/animations";
import Image from "next/image";

import {
    SiJavascript, SiHtml5, SiCss3, SiCplusplus, SiPython, SiReact,
    SiNextdotjs, SiNodedotjs, SiExpress, SiJsonwebtokens, SiSocketdotio,
    SiPrisma, SiFastapi, SiMongodb, SiMongoose, SiFirebase, SiAmazons3,
    SiRedis, SiGit, SiGithub, SiSwagger, SiCloudinary
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FaLock } from "react-icons/fa";

// Tech stack icon mapping with colors
const techIcons: { [key: string]: { icon: any; color: string } } = {
    "JavaScript (ES6+)": { icon: SiJavascript, color: "#F7DF1E" },
    "HTML5": { icon: SiHtml5, color: "#E34F26" },
    "CSS3": { icon: SiCss3, color: "#1572B6" },
    "C++": { icon: SiCplusplus, color: "#00599C" },
    "Python": { icon: SiPython, color: "#3776AB" },
    "React.js": { icon: SiReact, color: "#61DAFB" },
    "React Native": { icon: SiReact, color: "#61DAFB" },
    "Next.js": { icon: SiNextdotjs, color: "#000000" }, // White on dark bg
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    "Express.js": { icon: SiExpress, color: "#000000" }, // White on dark bg
    "RESTful APIs": { icon: TbApi, color: "#A8B9CC" },
    "JWT": { icon: SiJsonwebtokens, color: "#000000" }, // White on dark
    "OAuth": { icon: FaLock, color: "#4285F4" },
    "Socket.IO": { icon: SiSocketdotio, color: "#010101" }, // White on dark
    "Prisma": { icon: SiPrisma, color: "#2D3748" }, // White on dark
    "Agenda": { icon: null, color: "#A8B9CC" },
    "FastAPI": { icon: SiFastapi, color: "#009688" },
    "MongoDB": { icon: SiMongodb, color: "#47A248" },
    "Mongoose": { icon: SiMongoose, color: "#880000" },
    "Firebase": { icon: SiFirebase, color: "#FFCA28" },
    "Amazon S3": { icon: SiAmazons3, color: "#569A31" },
    "Redis": { icon: SiRedis, color: "#DC382D" },
    "Git": { icon: SiGit, color: "#F05032" },
    "GitHub": { icon: SiGithub, color: "#181717" }, // White on dark
    "Swagger": { icon: SiSwagger, color: "#85EA2D" },
    "Multer": { icon: null, color: "#A8B9CC" },
    "Cloudinary": { icon: SiCloudinary, color: "#3448C5" },
};

export default function Experience() {
    const { experience } = portfolioData;

    return (
        <section className="w-full h-auto px-6 py-10">
            <div className="max-w-2xl mx-auto">
                <div className="mb-12">
                    <p className="text-gray-500 text-sm mb-2">Featured</p>
                    <h2 className="text-4xl font-bold text-white">Experience</h2>
                </div>
                <FadeInStagger className="space-y-8">
                    {experience.map((exp, index) => (
                        <FadeInItem
                            key={index}
                            className="group"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gray-800 transition-colors overflow-hidden relative border border-gray-800">
                                    {exp.logo ? (
                                        <Image
                                            src={exp.logo}
                                            alt={`${exp.company} logo`}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <span className="text-white font-bold text-lg">
                                            {exp.company.substring(0, 2)}
                                        </span>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-4 mb-2">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="text-white font-semibold text-lg">
                                                    {exp.company}
                                                </h3>
                                                {exp.type === "Working" && (
                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-500/10 text-green-400 rounded text-xs font-medium">
                                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                                                        Working
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-400 text-sm">{exp.role}</p>
                                        </div>

                                        <div className="text-right text-sm flex-shrink-0">
                                            <p className="text-gray-400">
                                                {exp.startDate} - {exp.endDate}
                                            </p>
                                            <p className="text-gray-500">{exp.location}</p>
                                        </div>
                                    </div>

                                    {exp.description && exp.description.length > 0 && (
                                        <div className="mt-4 space-y-2">
                                            {exp.description.map((desc, i) => (
                                                <p key={i} className="text-gray-400 text-sm leading-relaxed">
                                                    • {desc}
                                                </p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            {index < experience.length - 1 && (
                                <div className="mt-8 border-t border-gray-800/50"></div>
                            )}
                        </FadeInItem>
                    ))}
                </FadeInStagger>
                <div className="mt-12 pt-8 border-t border-gray-800/50">
                    <p className="text-gray-500 text-sm mb-4">Technologies & Tools</p>
                    <div className="flex flex-wrap gap-3">
                        {[
                            "JavaScript (ES6+)",
                            "HTML5",
                            "CSS3",
                            "C++",
                            "Python",
                            "React.js",
                            "React Native",
                            "Next.js",
                            "Node.js",
                            "Express.js",
                            "RESTful APIs",
                            "JWT",
                            "OAuth",
                            "Socket.IO",
                            "Prisma",
                            "Agenda",
                            "FastAPI",
                            "MongoDB",
                            "Mongoose",
                            "Firebase",
                            "Amazon S3",
                            "Redis",
                            "Git",
                            "GitHub",
                            "Swagger",
                            "Multer",
                            "Cloudinary"
                        ].map((tech) => {
                            const techInfo = techIcons[tech];
                            const Icon = techInfo?.icon;
                            const style = { color: techInfo?.color === "#000000" || techInfo?.color === "#181717" || techInfo?.color === "#010101" ? "#ffffff" : techInfo?.color };

                            return (
                                <span
                                    key={tech}
                                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-900 rounded-md text-sm font-medium text-white border border-gray-800 hover:border-gray-700 transition-colors"
                                >
                                    {Icon ? (
                                        <Icon className="w-4 h-4" style={style} />
                                    ) : (
                                        <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                                    )}
                                    {tech}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
