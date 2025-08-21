import React from "react";
import { motion } from "framer-motion";

// Import your video files
import AniVfx from "../assets/AniVfx.mp4";
import FilmMaking from "../assets/FilmMaking.mp4";
import Photography from "../assets/photography.mp4";
import Acting from "../assets/Acting.mp4";
import DirectionScreenplay from "../assets/DirectionScreenplay.mp4";

const programs = [
    {
        id: 1,
        title: "Animation & VFX",
        description:
            "Dive into the world of creativity with Animation and VFX. Learn industry-leading tools and techniques to bring stories to life with stunning visuals.",
        video: AniVfx,
    },
    {
        id: 2,
        title: "Film Making",
        description:
            "Master the art of storytelling through film. Explore cinematography, directing, and editing to create impactful films.",
        video: FilmMaking,
    },
    {
        id: 3,
        title: "Photography",
        description:
            "Capture moments like a pro. Learn photography skills, lighting techniques, and editing to enhance your visual storytelling.",
        video: Photography,
    },
    {
        id: 4,
        title: "Acting",
        description:
            "Step into the spotlight! Learn expressions, dialogue delivery, and stage presence to shine as a performer.",
        video: Acting,
    },
    {
        id: 5,
        title: "Direction & Screenplay",
        description:
            "Bring stories to life by mastering screenplay writing and directing. Create impactful narratives for film and stage.",
        video: DirectionScreenplay,
    },
];

export default function Program() {
    return (
        <section className="py-16  text-white relative">
            <div className="container mx-auto px-6 lg:px-12">
                <motion.h2
                    className="text-3xl lg:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Our Programs
                </motion.h2>


                {/* Carousel Container */}
                <motion.div
                    className="flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {programs.map((program, index) => (
                        <motion.div
                            key={program.id}
                            className="min-w-[320px] md:min-w-[380px] lg:min-w-[420px] snap-center"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            {/* Card */}
                            <div className="group bg-gray-800 backdrop-blur-md overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.03] relative border border-gray-700">
                                {/* Video */}
                                <div className="overflow-hidden relative">
                                    <video
                                        src={program.video}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    />
                                    {/* Cinematic Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>

                                {/* Card Content */}
                                <div className="p-6 relative z-10">
                                    <h3 className="text-xl font-semibold mb-3 text-gray-100 group-hover:text-indigo-400 transition-colors duration-300">
                                        {program.title}
                                    </h3>
                                    <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                                        {program.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
