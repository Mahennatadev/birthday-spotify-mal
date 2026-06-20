"use client";

import {
  BadgeCheck,
  ListMusic,
  Maximize2,
  MicVocal,
  MonitorSpeaker,
  ChevronLeft,
  ChevronRight,
  Pause,
  PictureInPicture2,
  Play,
  Repeat2,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";

const tracks = [
  {
    number: "01",
    title: "25 June",
    subtitle: "A little opening story",
    href: "#born",
    duration: "2:10",
  },
  {
    number: "02",
    title: "Things I Like About You",
    subtitle: "Small things that make you special",
    href: "#about",
    duration: "3:05",
  },
  {
    number: "03",
    title: "Our Favorite Memories",
    subtitle: "Photos and moments",
    href: "#memories",
    duration: "2:45",
  },
  {
    number: "04",
    title: "Little Message For You",
    subtitle: "A birthday letter",
    href: "#message",
    duration: "4:12",
  },
  {
    number: "05",
    title: "Birthday Wishes",
    subtitle: "Prayers and hopes",
    href: "#wishes",
    duration: "3:20",
  },
  {
    number: "06",
    title: "Final Song",
    subtitle: "The final surprise",
    href: "#final",
    duration: "5:00",
  },
];

const trackDetails = [
  {
    number: "01",
    label: "Track 01",
    title: "25 June",
    badge: "The Day You Were Born",
    description:
      "This track is about the day the world became better because you were born.",
    lines: [
      "Tuhan pasti lagi bahagia saat nyiptain kamu. Kamu sadar ga klo kamu itu bener bener cantik? Ingin kuucapkan ribuan terima kasih pada tuhan karena udah menempatkan manusia seindah km di bumi yg berantakan ini. Makasih sudah lahir dan ngebiarin aku jadi saksi atas segala keindahan yg ada pada diri km. Aku sangat bersyukur karena di miliaran kemungkinan, semesta milih km untuk mendampingi langkahku. Kamu satu satunya tempat yang ingin aku datangi dalam keadaan apapun, km rumah buat aku.",
    ],
  },
  {
    number: "02",
    label: "Track 02",
    title: "Things I Like About You",
    badge: "Favorite Things",
    description:
      "A small list of things that make you special in your own way.",
    lines: [
      "I like the way you smile.",
      "I like the way you smell.",
      "I like the way you look at me.",
      "I like how you keep going, even when things are not easy.",
      "I like how your presence can make simple moments feel better.",
      "And I like how you are just being you.",
      "I like you because you’re so gorgeous, very kind, and a very cheerful person i’ve ever meet.",
      "I like you because you love me for who i am, thank you for loving the real me.",
    ],
  },
  {
    number: "04",
    label: "Track 04",
    title: "Little Message For You",
    badge: "Birthday Letter",
    description: "A short message made specially for your birthday.",
    images: [
      "/images/04-slide1.png",
      "/images/04-slide2.png",
      "/images/04-slide3.png",
    ],
    lines: [
      "Happy birthday.",
      "I hope today gives you many reasons to smile.",
      "I hope this year brings you peace, happiness, and beautiful surprises.",
      "Thank you for being someone worth celebrating.",
      "I hope this new chapter of your life wrapes you in love, growth, and quiet happiness. May every step you take lead you closer to your dreams, and every challenge shape you into someone even stronger and kinder. I wish for your heart to always feel safe, your smile to come easily, and your life to be filled with moments that remind you how special you truly are. You deserve a future that feels warm, steady, and full of hope.",
      "I hope we’ll always be together forever.",
    ],
  },
  {
    number: "05",
    label: "Track 05",
    title: "Birthday Wishes",
    badge: "Prayers & Hopes",
    description: "A few wishes for your new age and the journey ahead.",
    images: [
      "/images/05-slide1.png",
      "/images/05-slide2.png",
      "/images/05-slide3.png",
    ],
    lines: [
      "May your dreams get closer.",
      "May your heart feel lighter.",
      "May your life be as radiant as your soul.",
      "May every little thing you do bring you happiness.",
      "And may this year be kinder, softer, and brighter for you.",
      "You are my end goal, and i pray that, no harm will ever come to you, as long as i am alive.",
      "I am forever grateful to you, and i promise always to do right by you. Until death do us a part.",
    ],
  },
];

const memories = [
  {
    id: 1,
    title: "Memory #1",
    image: "/images/memory-1.png",
    shortDescription: "A moment I will always remember.",
    detailTitle: "The First Favorite Memory",
    detailDescription:
      "This is one of my favorite memories because it reminds me of a simple but meaningful moment.",
  },
  {
    id: 2,
    title: "Memory #2",
    image: "/images/memory-2.png",
    shortDescription: "One of the sweetest moments.",
    detailTitle: "A Sweet Little Moment",
    detailDescription:
      "Some moments may look ordinary, but they become special because of the person in them.",
  },
  {
    id: 3,
    title: "Memory #3",
    image: "/images/memory-3.png",
    shortDescription: "A memory that deserves to stay.",
    detailTitle: "A Memory Worth Keeping",
    detailDescription:
      "This memory deserves to stay here because it brings back a feeling that words cannot fully explain.",
  },
];

export default function Home() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState(tracks[0]);

  const activeIndex = useMemo(
    () => tracks.findIndex((track) => track.number === activeTrack.number),
    [activeTrack],
  );

  const [selectedMemory, setSelectedMemory] = useState<
    (typeof memories)[number] | null
  >(null);

  const [selectedTrackDetail, setSelectedTrackDetail] = useState<
    (typeof trackDetails)[number] | null
  >(null);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        return;
      }

      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleTrackClick = (
    event: MouseEvent<HTMLAnchorElement>,
    track: (typeof tracks)[number],
  ) => {
    setActiveTrack(track);

    const detail = trackDetails.find((item) => item.number === track.number);

    if (detail) {
      event.preventDefault();
      setSelectedTrackDetail(detail);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] pb-32 text-white">
      <audio
        ref={audioRef}
        src="/music/birthday-song.mp3"
        loop
        onEnded={() => setIsPlaying(false)}
      />

      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="absolute left-1/2 top-1/2 h-130 w-130 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1DB954]/20 blur-[120px]" />

        <div className="relative z-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-[#1DB954]">
            Birthday Playlist
          </p>

          <h1 className="max-w-3xl text-5xl font-black tracking-tight md:text-7xl">
            A Special Playlist For Kimmy
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-center text-base leading-7 text-zinc-300 md:text-lg">
            Made with love, memories, and a little surprise for your special
            day.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#playlist"
              onClick={() => setActiveTrack(tracks[0])}
              className="rounded-full bg-[#1DB954] px-8 py-4 text-sm font-bold text-black transition hover:scale-105 hover:bg-[#1ed760]"
            >
              <span className="inline-flex items-center gap-2">
                <Play className="h-4 w-4 fill-black" strokeWidth={3} />
                Open Playlist
              </span>
            </a>

            <button
              type="button"
              onClick={togglePlay}
              className="rounded-full border border-white/15 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur transition hover:scale-105 hover:bg-white/15"
            >
              {isPlaying ? "Pause Music" : "Play Music"}
            </button>
          </div>
        </div>
      </section>

      <section id="playlist" className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 rounded-3xl bg-linear-to-b from-[#1DB954]/40 via-[#0f3d24] to-zinc-950 p-6 shadow-2xl md:flex-row md:items-end md:p-10">
            <div className="relative aspect-square w-full max-w-60 overflow-hidden rounded-2xl bg-zinc-800 shadow-2xl">
              <Image
                src="/images/cover.png"
                alt="Birthday playlist cover"
                fill
                sizes="(max-width: 768px) 100vw, 240px"
                className="object-cover"
                priority
              />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold uppercase text-zinc-200">
                Playlist
              </p>

              <h2 className="mt-3 text-4xl font-black md:text-7xl">
                Happy Birthday, Rere
              </h2>

              <p className="mt-4 max-w-2xl text-zinc-300">
                A playlist filled with memories, wishes, and little things about
                you.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-zinc-300">
                <span className="font-bold text-white">Created by Akmal</span>
                <span>•</span>
                <span>6 songs</span>
                <span>•</span>
                <span>special memories</span>
              </div>
            </div>
          </div>

          <div className="spotify-scroll-x mt-8 rounded-3xl bg-zinc-950/90 p-4 ring-1 ring-white/10">
            <div className="mb-4 grid grid-cols-[45px_1fr_70px] border-b border-white/10 px-4 pb-3 text-sm text-zinc-400">
              <span>#</span>
              <span>Title</span>
              <span className="text-right">Time</span>
            </div>

            <div className="space-y-1">
              {tracks.map((track) => {
                const isActive = activeTrack.number === track.number;

                return (
                  <a
                    key={track.number}
                    href={track.href}
                    onClick={(event) => handleTrackClick(event, track)}
                    className={`grid grid-cols-[45px_1fr_70px] rounded-xl px-4 py-3 transition ${
                      isActive ? "bg-white/10" : "hover:bg-white/10"
                    }`}
                  >
                    <span
                      className={
                        isActive ? "font-bold text-[#1DB954]" : "text-zinc-400"
                      }
                    >
                      {isActive && isPlaying ? (
                        <Volume2 className="h-4 w-4" />
                      ) : (
                        track.number
                      )}
                    </span>

                    <span>
                      <span
                        className={`block font-semibold ${
                          isActive ? "text-[#1DB954]" : "text-white"
                        }`}
                      >
                        {track.title}
                      </span>
                      <span className="text-sm text-zinc-400">
                        {track.subtitle}
                      </span>
                    </span>

                    <span className="text-right text-sm text-zinc-400">
                      {track.duration}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <BirthdaySection
        id="born"
        label="Track 01"
        title="25 June"
        description="This track is about the day the world became better because you were born."
      />

      <BirthdaySection
        id="about"
        label="Track 02"
        title="Things I Like About You"
        description="I like the way you smile, the way you try your best, and the way you make little moments feel special."
      />

      <section id="memories" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#1DB954]">
            Track 03
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Our Favorite Memories
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-300">
            Some moments deserve to stay forever, just like favorite songs in a
            playlist.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {memories.map((memory) => (
              <button
                key={memory.id}
                type="button"
                onClick={() => setSelectedMemory(memory)}
                className="group rounded-3xl bg-zinc-900 p-4 text-left ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-zinc-800"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-800">
                  <Image
                    src={memory.image}
                    alt={memory.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-4 font-bold">{memory.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  {memory.shortDescription}
                </p>

                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#1DB954]">
                  Click to open
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <BirthdaySection
        id="message"
        label="Track 04"
        title="Little Message For You"
        description="Happy birthday. I hope this year brings you more peace, more happiness, and more reasons to smile."
      />

      <BirthdaySection
        id="wishes"
        label="Track 05"
        title="Birthday Wishes"
        description="May your dreams get closer, may your heart feel lighter, and may this year be kinder to you."
      />

      <section id="final" className="px-6 py-24 md:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#1DB954] p-8 text-center text-black md:p-14">
          <p className="text-sm font-black uppercase tracking-[0.35em]">
            Final Song
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-6xl">
            Happy Birthday, Rere
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium">
            SAYANG! IT'S YOUR BIRTHDAY! happy birthday to u, my love, my wife,
            my everything. Today it’s ur day dan aku mau kamu tau seberapa besar
            aku sayang dan cinta sama kamu. on your special day, i love you now,
            and always will. in every possible way. Kamu itu rumah buat aku. U
            are the one i care about most, lebih dari apa pun. And i hope kita
            bisa terus kaya gini selamanya. I can’t even find the right words to
            explain how much you mean to me. rasanya tu, kalau pakai kata-kata
            malah ga cukup. kadang cinta itu terlalu besar buat dijelasin, tapi
            selalu bisa dirasain dan kamu pasti bisa ngerasain itu dari aku. so
            on your birthday, i just want to remind you again i choose you.
            setiap hari. setiap waktu. in every lifetime, i’d still choose you.
            and i’ll say it again and again, karena ulang tahun kamu bukan cuma
            perayaan umur, tapi juga kesempatan buat aku bilang, I LOVE JUST
            YOU! hari ini, nikmatin setiap momen ya. tertawa, bahagia,
            dikelilingi cinta dari orang-orang terdekatmu dan jangan lupa, ada
            aku yang paling depan, paling kenceng teriaknya HAPPY BIRTHDAY
            SAYANGGG!🤍
          </p>

          <a
            href="#playlist"
            onClick={() => setActiveTrack(tracks[0])}
            className="mt-10 inline-flex rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:scale-105"
          >
            ↻ Replay Playlist
          </a>
        </div>
      </section>

      {selectedTrackDetail && (
        <TrackDetailModal
          track={selectedTrackDetail}
          onClose={() => setSelectedTrackDetail(null)}
        />
      )}

      {selectedMemory && (
        <MemoryModal
          memory={selectedMemory}
          onClose={() => setSelectedMemory(null)}
        />
      )}

      <BottomMusicPlayer
        isPlaying={isPlaying}
        activeTrack={activeTrack}
        activeIndex={activeIndex}
        onTogglePlay={togglePlay}
      />
    </main>
  );
}

type BirthdaySectionProps = {
  id: string;
  label: string;
  title: string;
  description: string;
};

function BirthdaySection({
  id,
  label,
  title,
  description,
}: BirthdaySectionProps) {
  return (
    <section id={id} className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-4xl rounded-3xl bg-zinc-950 p-8 ring-1 ring-white/10 md:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#1DB954]">
          {label}
        </p>

        <h2 className="mt-4 text-4xl font-black md:text-5xl">{title}</h2>

        <p className="mt-6 text-lg leading-8 text-zinc-300">{description}</p>
      </div>
    </section>
  );
}

type MemoryModalProps = {
  memory: (typeof memories)[number];
  onClose: () => void;
};

function MemoryModal({ memory, onClose }: MemoryModalProps) {
  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
      <button
        type="button"
        aria-label="Close memory detail"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-zinc-950 p-5 ring-1 ring-white/10 md:p-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-white hover:text-black"
          aria-label="Close popup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-zinc-800">
          <Image
            src={memory.image}
            alt={memory.title}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
        </div>

        <div className="pt-6">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#1DB954]">
            Memory Detail
          </p>

          <h3 className="mt-3 text-3xl font-black md:text-4xl">
            {memory.detailTitle}
          </h3>

          <p className="mt-4 leading-7 text-zinc-300">
            {memory.detailDescription}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-8 rounded-full bg-[#1DB954] px-6 py-3 text-sm font-bold text-black transition hover:scale-105 hover:bg-[#1ed760]"
          >
            Close Memory
          </button>
        </div>
      </div>
    </div>
  );
}

type TrackDetailModalProps = {
  track: (typeof trackDetails)[number];
  onClose: () => void;
};

function TrackDetailModal({ track, onClose }: TrackDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const hasImages = Boolean(track.images?.length);
  const activeImage = track.images?.[activeImageIndex];

  const handlePrevImage = () => {
    if (!track.images?.length) return;

    setActiveImageIndex((currentIndex) =>
      currentIndex === 0 ? track.images.length - 1 : currentIndex - 1,
    );
  };

  const handleNextImage = () => {
    if (!track.images?.length) return;

    setActiveImageIndex((currentIndex) =>
      currentIndex === track.images.length - 1 ? 0 : currentIndex + 1,
    );
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center px-4 py-4">
      <button
        type="button"
        aria-label="Close track detail"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      <div
        className={`relative z-10 flex h-[calc(100dvh-2rem)] max-h-190 w-full min-h-0 overflow-hidden rounded-4xl border border-white/10 bg-[#121212] shadow-2xl ${
          hasImages ? "max-w-5xl" : "max-w-xl"
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#1DB954]/30 to-transparent" />

        <div
          className={`relative grid h-full min-h-0 w-full ${
            hasImages
              ? "grid-rows-[280px_1fr] md:grid-cols-[1fr_1fr] md:grid-rows-1"
              : "grid-cols-1"
          }`}
        >
          {hasImages && activeImage && (
            <div className="relative min-h-0 overflow-hidden bg-black">
              <Image
                src={activeImage}
                alt={`${track.title} image ${activeImageIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/20" />

              {track.images && track.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-white hover:text-black"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-white hover:text-black"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
                    {track.images.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`h-2 rounded-full transition ${
                          activeImageIndex === index
                            ? "w-6 bg-[#1DB954]"
                            : "w-2 bg-white/50 hover:bg-white"
                        }`}
                        aria-label={`Open image ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="spotify-scroll-y relative min-h-0 p-6 pr-8 md:p-8 md:pr-10">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#1DB954]">
                  {track.label}
                </p>

                <h3 className="mt-3 text-3xl font-black leading-tight text-white md:text-4xl">
                  {track.title}
                </h3>

                <div className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-zinc-300">
                  {track.badge}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-black"
                aria-label="Close popup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="rounded-3xl bg-black/35 p-5 ring-1 ring-white/10">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-zinc-500">
                {hasImages ? "Story" : "Lyrics"}
              </p>

              <p className="mt-4 leading-7 text-zinc-300">
                {track.description}
              </p>

              <div className="mt-6 space-y-4">
                {track.lines.map((line, index) => (
                  <p
                    key={index}
                    className="text-xl font-bold leading-8 text-white md:text-2xl"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 pb-2">
              <div className="text-xs text-zinc-500">
                Birthday Playlist • Special Track
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#1DB954] px-5 py-3 text-sm font-bold text-black transition hover:scale-105 hover:bg-[#1ed760]"
              >
                Close Track
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type BottomMusicPlayerProps = {
  isPlaying: boolean;
  activeTrack: (typeof tracks)[number];
  activeIndex: number;
  onTogglePlay: () => void;
};

function BottomMusicPlayer({
  isPlaying,
  activeTrack,
  activeIndex,
  onTogglePlay,
}: BottomMusicPlayerProps) {
  const progress = ((activeIndex + 1) / tracks.length) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black px-4 py-3">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded bg-zinc-800">
            <Image
              src="/images/song-cover.png"
              alt="Now playing cover"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-bold text-white">
                {activeTrack.title}
              </p>

              <span className="hidden text-[#1DB954] sm:inline-flex">
                <BadgeCheck className="h-4 w-4 fill-[#1DB954] text-black" />
              </span>
            </div>

            <p className="truncate text-xs text-zinc-400">
              Birthday Playlist for Rere
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="hidden text-zinc-400 transition hover:text-white md:inline-flex"
              aria-label="Shuffle"
            >
              <Shuffle className="h-4 w-4" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              className="hidden text-zinc-400 transition hover:text-white md:inline-flex"
              aria-label="Previous track"
            >
              <SkipBack className="h-5 w-5 fill-current" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
              aria-label={isPlaying ? "Pause music" : "Play music"}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-black" strokeWidth={3} />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-black" strokeWidth={3} />
              )}
            </button>

            <button
              type="button"
              className="hidden text-zinc-400 transition hover:text-white md:inline-flex"
              aria-label="Next track"
            >
              <SkipForward className="h-5 w-5 fill-current" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              className="hidden text-zinc-400 transition hover:text-white md:inline-flex"
              aria-label="Repeat"
            >
              <Repeat2 className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>

          <div className="hidden w-90 items-center gap-3 text-xs text-zinc-400 md:flex">
            <span>0:01</span>

            <div className="group h-1 flex-1 cursor-pointer overflow-hidden rounded-full bg-zinc-700">
              <div
                className="h-full rounded-full bg-white transition group-hover:bg-[#1DB954]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span>{activeTrack.duration}</span>
          </div>
        </div>

        <div className="hidden items-center justify-end gap-4 text-zinc-400 md:flex">
          <button
            type="button"
            className="transition hover:text-white"
            aria-label="Lyrics"
          >
            <MicVocal className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            className="transition hover:text-white"
            aria-label="Queue"
          >
            <ListMusic className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            className="transition hover:text-white"
            aria-label="Devices"
          >
            <MonitorSpeaker className="h-5 w-5" strokeWidth={2} />
          </button>

          <div className="flex items-center gap-2">
            <Volume2 className="h-5 w-5" strokeWidth={2} />

            <div className="h-1 w-24 overflow-hidden rounded-full bg-zinc-700">
              <div className="h-full w-3/4 rounded-full bg-white" />
            </div>
          </div>

          <button
            type="button"
            className="transition hover:text-white"
            aria-label="Mini player"
          >
            <PictureInPicture2 className="h-5 w-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            className="transition hover:text-white"
            aria-label="Fullscreen"
          >
            <Maximize2 className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
