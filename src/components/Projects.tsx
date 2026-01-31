"use client";

import { useState } from "react";
import portfolioData from "@/data/portfolio.json";
import Image from "next/image";
import { FadeInStagger, FadeInItem } from "@/components/ui/animations";
import { AnimatePresence, motion } from "framer-motion";

export default function Projects() {
    const { projects } = portfolioData;
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
    const [showAll, setShowAll] = useState(false);

    const visibleProjects = showAll ? projects : projects.slice(0, 4);

    return (
        <section className="w-full h-auto px-6 py-10">
            <div className="max-w-2xl mx-auto">
                <div className="mb-12">
                    <p className="text-gray-500 text-sm mb-2">Featured</p>
                    <h2 className="text-4xl font-bold text-white">Projects</h2>
                </div>
                <FadeInStagger key={showAll ? "all" : "limited"} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {visibleProjects.map((project, index) => (
                        <FadeInItem
                            key={index}
                            className="group rounded-lg bg-gray-900/30 overflow-hidden border border-gray-800/50 hover:border-gray-700/50 transition-all"
                        >
                            <div className="aspect-video bg-gray-900 relative overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-semibold text-white">
                                        {project.title}
                                    </h3>
                                </div>

                                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer">
                                        View Details
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </FadeInItem>
                    ))}
                </FadeInStagger>

                {!showAll && projects.length > 4 && (
                    <div className="flex justify-center mt-12">
                        <button
                            onClick={() => setShowAll(true)}
                            className="px-8 py-3 bg-gray-900 border border-gray-800 hover:bg-gray-800 hover:border-gray-700 text-white rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-black/50 text-sm font-medium flex items-center gap-2 group"
                        >
                            <span>See More Projects</span>
                            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-black border border-gray-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors z-10"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <div className="flex flex-col">
                                <div className="relative w-full h-48 md:h-64 bg-gray-950">
                                    <Image
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        fill
                                        className="object-cover object-top"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                                </div>
                                <div className="p-6 md:p-8">
                                    <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                                    <p className="text-gray-400 mb-8 text-lg">{selectedProject.description}</p>

                                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Key Features</h4>
                                            <ul className="space-y-3">
                                                {selectedProject.details.map((detail, idx) => (
                                                    <li key={idx} className="flex items-start gap-3 text-gray-400">
                                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                                                        <span className="leading-relaxed">{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Technologies</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedProject.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-3 py-1.5 bg-gray-800/50 border border-gray-700/50 rounded-full text-sm text-gray-300 hover:bg-gray-800 hover:border-gray-600 transition-colors cursor-default"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-6 border-t border-gray-800/50">
                                        {selectedProject.link && selectedProject.link !== "#" && (
                                            <a
                                                href={selectedProject.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all transform hover:scale-105 shadow-lg shadow-white/10 flex items-center gap-2"
                                            >
                                                <span>View Project</span>
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
