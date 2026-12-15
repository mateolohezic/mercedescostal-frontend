'use client'

import { useEffect, useState } from "react";
import { SoundOnIcon, SoundOffIcon, PlayIcon, PauseIcon } from "@/icons";
import { useLazyVideo } from "@/hooks/useLazyVideo";

interface Props{
    video: string;
    videoMobile?: string;
}

export const CollectionVideo = ({video, videoMobile}:Props) => {
    const [src, setSrc] = useState<string | null>(videoMobile ? null : video);

    useEffect(() => {
        if (!videoMobile) return;
        setSrc(window.matchMedia('(max-width: 768px)').matches ? videoMobile : video);
    }, [video, videoMobile]);

    const { videoRef, containerRef, shouldLoad, isMuted, isPlaying, toggleMute, togglePlayPause } = useLazyVideo();

    return (
        <div ref={containerRef} className="w-full aspect-video relative">
            <div className="absolute bottom-4 right-4 flex gap-4 z-50">
                <button
                    type="button"
                    onClick={togglePlayPause}
                    className="text-white opacity-75 hover:opacity-100 text-3xl pointer-events-auto cursor-pointer transition-150"
                >
                    { isPlaying ? <PauseIcon/> : <PlayIcon/> }
                </button>
                <button
                    type="button"
                    onClick={toggleMute}
                    className="text-white opacity-75 hover:opacity-100 text-3xl pointer-events-auto cursor-pointer transition-150"
                >
                    { isMuted ? <SoundOffIcon/> : <SoundOnIcon/> }
                </button>
            </div>
            <video
                key={src ?? 'pending'}
                ref={videoRef}
                controls={false}
                playsInline
                autoPlay
                muted
                loop
                preload="none"
                className="size-full object-cover pointer-events-none select-none bg-black/5"
            >
                { shouldLoad && src && <source src={src} type="video/mp4" /> }
                Tu navegador no soporta este video.
            </video>
        </div>
    )
}
