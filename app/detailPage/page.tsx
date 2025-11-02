import React from 'react';

import Game1 from "@/public/game/game2.jpg";
import Image from 'next/image';
// --- DUMMY DATA ---
// You can replace this with data from an API call
const episodeData = [
    { id: 1, title: 'The Beginning', duration: '22min' },
    { id: 2, title: 'A New Challenge', duration: '24min' },
    { id: 3, title: 'Into the Abyss', duration: '23min' },
    { id: 4, title: 'Secrets Revealed', duration: '25min' },
    { id: 5, title: 'The Final Stand', duration: '26min' },
    { id: 6, title: 'Epilogue', duration: '21min' },
    { id: 1, title: 'The Beginning', duration: '22min' },
    { id: 2, title: 'A New Challenge', duration: '24min' },
    { id: 3, title: 'Into the Abyss', duration: '23min' },
    { id: 4, title: 'Secrets Revealed', duration: '25min' },
    { id: 5, title: 'The Final Stand', duration: '26min' },
    { id: 6, title: 'Epilogue', duration: '21min' },
    { id: 1, title: 'The Beginning', duration: '22min' },
    { id: 2, title: 'A New Challenge', duration: '24min' },
    { id: 3, title: 'Into the Abyss', duration: '23min' },
    { id: 4, title: 'Secrets Revealed', duration: '25min' },
    { id: 5, title: 'The Final Stand', duration: '26min' },
    { id: 6, title: 'Epilogue', duration: '21min' },
    { id: 1, title: 'The Beginning', duration: '22min' },
    { id: 2, title: 'A New Challenge', duration: '24min' },
    { id: 3, title: 'Into the Abyss', duration: '23min' },
    { id: 4, title: 'Secrets Revealed', duration: '25min' },
    { id: 5, title: 'The Final Stand', duration: '26min' },
    { id: 6, title: 'Epilogue', duration: '21min' },
    { id: 1, title: 'The Beginning', duration: '22min' },
    { id: 2, title: 'A New Challenge', duration: '24min' },
    { id: 3, title: 'Into the Abyss', duration: '23min' },
    { id: 4, title: 'Secrets Revealed', duration: '25min' },
    { id: 5, title: 'The Final Stand', duration: '26min' },
    { id: 6, title: 'Epilogue', duration: '21min' },
];

const DetailPage = () => {
    return (
        <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-6 lg:p-8">
            <main className="max-w-7xl mx-auto">
                {/* Main container for the two-column layout */}
                <div className="flex flex-col md:flex-row md:gap-8 lg:gap-12">

                    {/* ====== PART 1: Banner and Description ====== */}
                    {/* On medium screens and up, this takes up 2/3 of the width */}
                    <div className="w-full md:w-2/3 lg:w-3/4">

                        {/* Image Banner */}
                        <div className="w-full relative aspect-video overflow-hidden rounded-lg shadow-lg">
                            <Image
                                src={Game1}
                                alt="Show Banner:"
                                fill={true}
                                className= "object-cover"
                            />
                        </div>

                        {/* Description */}
                        <div className="mt-6">
                            <h1 className="text-3xl md:text-4xl font-bold mb-4">
                                Mahagatha
                            </h1>
                            <p className="text-gray-400 leading-relaxed">
                                This is a detailed description of the show. It covers the main plot points, introduces the key characters, and sets the tone for the series. This text block can be as long or as short as needed to give viewers a good idea of what to expect. It's designed to be engaging and informative.
                            </p>
                        </div>
                    </div>

                    {/* ====== PART 2: Episode List ====== */}
                    {/* On medium screens and up, this takes up 1/3 of the width */}
                    <div className="w-full md:w-1/3 lg:w-1/4 mt-8 md:mt-0">
                        <h2 className="text-2xl font-semibold mb-4 border-b-2 border-gray-700 pb-2">
                            Episodes
                        </h2>

                        {/* List Container with Scroll */}
                        <ul className="
                flex flex-col gap-3 h-[50vh] 
                md:h-auto md:max-h-[70vh] 
                overflow-y-auto pr-2 
  
                /* --- Add these classes for the scrollbar --- */
                scrollbar-thin 
                scrollbar-thumb-gray-600 
                scrollbar-track-gray-900
                hover:scrollbar-thumb-gray-500
            ">
                            {episodeData.map((episode) => (
                                <li
                                    key={episode.id}
                                    className="flex items-center justify-between p-3 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-lg font-bold text-gray-500">
                                            {episode.id}
                                        </span>
                                        <span className="font-medium">{episode.title}</span>
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        {episode.duration}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default DetailPage;