import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Fab } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";

interface MusicFabPlayerProps {
  src: string;
  backgroundColor: string;
  /** Segundo desde el que debe empezar (y volver al hacer loop). */
  startTime?: number;
}

export interface MusicFabPlayerHandle {
  play: () => void;
  pause: () => void;
}

function seekToStart(audio: HTMLAudioElement, startTime: number) {
  if (startTime <= 0) return;
  if (!Number.isFinite(audio.duration) || startTime >= audio.duration) return;
  if (Math.abs(audio.currentTime - startTime) < 0.3) return;
  try {
    audio.currentTime = startTime;
  } catch {
    // El navegador rechaza el seek hasta que el archivo es seekable.
  }
}

const MusicFabPlayer = forwardRef<MusicFabPlayerHandle, MusicFabPlayerProps>(
  ({ src, backgroundColor, startTime = 0 }, ref) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const blobUrlRef = useRef<string | null>(null);
    const wantsPlayRef = useRef(false);
    const pendingRef = useRef(false);
    const generationRef = useRef(0);
    const fadeRef = useRef<number | null>(null);
    const startedRef = useRef<(audio: HTMLAudioElement) => void>(() => {});
    const [isPlaying, setIsPlaying] = useState(false);

    const stopFade = () => {
      if (fadeRef.current !== null) {
        window.clearInterval(fadeRef.current);
        fadeRef.current = null;
      }
    };

    const markPlaying = (audio: HTMLAudioElement) => {
      pendingRef.current = false;
      if (!wantsPlayRef.current) return;
      setIsPlaying(true);
      stopFade();
      fadeRef.current = window.setInterval(() => {
        if (!wantsPlayRef.current) {
          stopFade();
          return;
        }
        audio.volume = Math.min(audio.volume + 0.05, 1);
        if (audio.volume >= 1) stopFade();
      }, 100);
    };

    startedRef.current = markPlaying;

    useEffect(() => {
      let cancelled = false;
      let localReady = false;
      let requestId = 0;
      let running = 0;
      const audio = document.createElement("audio");
      audio.preload = "auto";
      audio.loop = startTime <= 0;
      audio.setAttribute("playsinline", "true");
      audio.setAttribute("webkit-playsinline", "true");
      audio.setAttribute("aria-hidden", "true");
      // En el DOM, pero sin display:none: iOS y los navegadores de WhatsApp
      // e Instagram no reproducen un audio oculto con display:none.
      audio.style.position = "absolute";
      audio.style.width = "1px";
      audio.style.height = "1px";
      audio.style.opacity = "0";
      audio.style.pointerEvents = "none";
      document.body.appendChild(audio);
      audioRef.current = audio;

      const controller = new AbortController();

      const applyLocal = (url: string) => {
        if (cancelled || localReady) return;
        if (!audio.paused && audio.currentTime > 0.05) {
          URL.revokeObjectURL(url);
          return;
        }
        localReady = true;
        blobUrlRef.current = url;
        audio.src = url;
        if (!wantsPlayRef.current) return;

        const generation = ++generationRef.current;
        pendingRef.current = true;
        audio.volume = 0;
        audio
          .play()
          .then(() => {
            if (generation !== generationRef.current) return;
            startedRef.current(audio);
          })
          .catch(() => {
            if (generation === generationRef.current) pendingRef.current = false;
          });
      };

      const loadLocal = (signal?: AbortSignal) => {
        const id = ++requestId;
        running += 1;
        return fetch(src, signal ? { signal } : undefined)
          .then(async (response) => {
            if (!response.ok) throw new Error("audio");
            const bytes = await response.arrayBuffer();
            if (cancelled || id !== requestId) return;
            const url = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
            if (cancelled || id !== requestId) {
              URL.revokeObjectURL(url);
              return;
            }
            applyLocal(url);
          })
          .catch(() => undefined)
          .finally(() => {
            running -= 1;
          });
      };

      // Con datos móviles el navegador no precarga el audio y las operadoras
      // suelen romper las peticiones por rangos. Se baja el archivo completo
      // y se reproduce desde memoria, con un tipo MIME que los teléfonos aceptan.
      void loadLocal(controller.signal);

      const onPlaying = () => {
        if (startTime > 0) seekToStart(audio, startTime);
      };

      const onTimeUpdate = () => {
        if (!localReady && audio.currentTime > 0.5) controller.abort();
      };

      const onEnded = () => {
        if (startTime <= 0 || !wantsPlayRef.current) return;
        seekToStart(audio, startTime);
        void audio.play();
      };

      const onError = () => {
        if (cancelled || localReady || running > 0) return;
        if (!audio.getAttribute("src")) return;
        void loadLocal();
      };

      audio.addEventListener("playing", onPlaying);
      audio.addEventListener("timeupdate", onTimeUpdate);
      audio.addEventListener("error", onError);
      if (startTime > 0) audio.addEventListener("ended", onEnded);

      return () => {
        cancelled = true;
        controller.abort();
        stopFade();
        audio.pause();
        audio.removeEventListener("playing", onPlaying);
        audio.removeEventListener("timeupdate", onTimeUpdate);
        audio.removeEventListener("error", onError);
        audio.removeEventListener("ended", onEnded);
        audio.remove();
        audioRef.current = null;
        pendingRef.current = false;
        if (blobUrlRef.current) {
          URL.revokeObjectURL(blobUrlRef.current);
          blobUrlRef.current = null;
        }
      };
    }, [src, startTime]);

    const play = () => {
      const audio = audioRef.current;
      if (!audio) return;
      wantsPlayRef.current = true;

      if (!audio.getAttribute("src")) {
        audio.src = blobUrlRef.current ?? src;
      }

      if (!audio.paused) {
        setIsPlaying(true);
        return;
      }
      if (pendingRef.current) return;

      const generation = ++generationRef.current;
      pendingRef.current = true;
      audio.volume = 0;

      const retry = () => {
        if (generation !== generationRef.current || !wantsPlayRef.current || !audio.paused) return;
        pendingRef.current = true;
        audio
          .play()
          .then(() => {
            if (generation !== generationRef.current) return;
            markPlaying(audio);
          })
          .catch(() => {
            if (generation === generationRef.current) pendingRef.current = false;
          });
      };

      audio
        .play()
        .then(() => {
          if (generation !== generationRef.current) return;
          markPlaying(audio);
        })
        .catch((error: unknown) => {
          if (generation !== generationRef.current) return;
          pendingRef.current = false;
          if (!wantsPlayRef.current) return;
          const name = error instanceof DOMException ? error.name : "";
          // Sin gesto del usuario no se puede reintentar solo.
          if (name === "NotAllowedError") return;
          if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
            retry();
            return;
          }
          audio.addEventListener("canplay", retry, { once: true });
        });
    };

    const pause = () => {
      wantsPlayRef.current = false;
      pendingRef.current = false;
      generationRef.current += 1;
      stopFade();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.volume = 1;
      }
      setIsPlaying(false);
    };

    useImperativeHandle(ref, () => ({
      play,
      pause,
    }));

    return (
      <Fab
        onClick={() => (isPlaying ? pause() : play())}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 1000,
          backgroundColor,
          color: "#fff",
          "&:hover": { backgroundColor },
        }}
      >
        {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
      </Fab>
    );
  }
);

export default MusicFabPlayer;
