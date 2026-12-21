import { INTAKE_COPY } from "@/constants";

const isFileVideo = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

/** Explainer video. Direct files use <video>, anything else (YouTube, Vimeo…) is embedded as an iframe. */
export const IntroVideo = ({ url }: { url: string }) => (
  <div className="space-y-4">
    <p className="mx-auto max-w-xl text-center text-sm leading-relaxed text-gray-600">{INTAKE_COPY.videoIntro}</p>
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-lg">
      {isFileVideo(url) ? (
        <video src={url} controls playsInline preload="metadata" className="h-full w-full" />
      ) : (
        <iframe
          src={url}
          title="Intake instructions"
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="h-full w-full border-0"
        />
      )}
    </div>
  </div>
);
