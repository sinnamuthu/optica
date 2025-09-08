import mdVideo from "../../assets/about/md-video.mp4"; // ← replace with your MP4
import mdPoster from "../../assets/about/md-poster.jpg"; // ← optional poster image

export default function MDVideo() {
  return (
    <section className="py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl overflow-hidden shadow-xl bg-black">
          <video
            className="w-full h-[240px] sm:h-[320px] md:h-[420px] object-cover"
            src={mdVideo}
            poster={mdPoster}
            controls
            playsInline
          />
        </div>
      </div>
    </section>
  );
}
