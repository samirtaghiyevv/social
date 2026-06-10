import { Music, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    audioRef.current = new Audio("/got.mp3");

    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.log("Xəta:", err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-white/20 w-full max-w-200 p-3 rounded-2xl border border-white/40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-lg text-indigo-500">
            <Music />
          </div>
          <div className="flex flex-col">
            <h2 className="font-bold text-white">Game Of Thrones</h2>
            <span className="text-sm text-white/50 font-medium">HBO</span>
          </div>
        </div>
        <button
          onClick={togglePlay}
          className="bg-white/20 text-white w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
      </div>
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleProgressChange}
          className="w-full h-2 bg-gray-700 indigo800 rounded-lg appearance-none cursor-pointer custom-range"
          style={{
            background: `linear-gradient(to right, #372aac ${progressPercentage}%, #ffffff20 ${progressPercentage}%)`,
          }}
        />

        <div className="flex justify-between text-sm text-white/50 font-medium">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
