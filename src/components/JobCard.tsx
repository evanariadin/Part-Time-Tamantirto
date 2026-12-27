"use client";

import type { Job } from "@/types/job";

interface JobCardProps {
  job: Job;
}

const SITE_NAME = "Part Time Tamantirto";

function buildApplyLink(job: Job): string {
  const message = `Halo Kak, saya lihat loker ${job.posisi} di ${job.nama_usaha} dari ${SITE_NAME}. Apakah masih buka? Saya mahasiswa dan tertarik melamar.`;
  return `https://wa.me/${job.nomor_wa}?text=${encodeURIComponent(message)}`;
}

function buildShareLink(job: Job): string {
  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://parttimetamantirto.web.id";
  const message = `Info loker part time Tamantirto: ${job.posisi} di ${job.nama_usaha} (${job.tipe_shift}, ${job.kisaran_gaji}). Cek di ${origin}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function shiftLabel(tipe: Job["tipe_shift"]): string {
  switch (tipe) {
    case "Weekday Sore/Malam":
      return "Sore / malam";
    case "Weekend Only":
      return "Akhir pekan";
    case "Fleksibel Kuliah":
      return "Fleksibel kuliah";
    default:
      return tipe;
  }
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-[0.84rem] leading-6 sm:grid-cols-[6rem_minmax(0,1fr)]">
      <dt className="text-muted">{label}</dt>
      <dd className="m-0 min-w-0 text-foreground">{value}</dd>
    </div>
  );
}

export function JobCard({ job }: JobCardProps) {
  const applyHref = buildApplyLink(job);
  const shareHref = buildShareLink(job);
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${job.lokasi_patokan}, Tamantirto, Kasihan, Bantul`
  )}`;

  return (
    <article className="flex h-full flex-col border-b border-border py-6 sm:py-7">
      <div className="flex items-start justify-between gap-4">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
          {job.nama_usaha}
        </p>
        <p className="shrink-0 text-[0.72rem] font-medium tracking-[0.01em] text-accent">
          {shiftLabel(job.tipe_shift)}
        </p>
      </div>

      <h3 className="mt-3 font-serif text-[1.7rem] leading-[1.1] tracking-tight text-foreground sm:text-[1.9rem]">
        {job.posisi}
      </h3>

      <dl className="mt-5 flex flex-1 flex-col gap-2.5">
        <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-[0.84rem] leading-6 sm:grid-cols-[6rem_minmax(0,1fr)]">
          <dt className="text-muted">Lokasi</dt>
          <dd className="m-0 min-w-0">
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={`Buka lokasi ${job.nama_usaha} di Google Maps: ${job.lokasi_patokan}`}
            >
              {job.lokasi_patokan}
            </a>
          </dd>
        </div>
        <Detail label="Jam kerja" value={job.jam_kerja} />
        <Detail label="Gaji" value={job.kisaran_gaji} />
        <Detail label="Syarat" value={job.syarat_utama} />
      </dl>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={applyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors duration-150 hover:bg-[#184a3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label={`Lamar posisi ${job.posisi} di ${job.nama_usaha} lewat WhatsApp`}
        >
          Lamar lewat WhatsApp
        </a>
        <a
          href={shareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center px-1 py-2 text-sm font-medium text-muted underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-foreground hover:decoration-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:justify-start"
          aria-label={`Bagikan lowongan ${job.posisi} di ${job.nama_usaha} lewat WhatsApp`}
        >
          Bagikan
        </a>
      </div>
    </article>
  );
}
