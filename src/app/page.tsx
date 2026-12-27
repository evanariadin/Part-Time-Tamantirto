import Image from "next/image";
import type { Job } from "@/types/job";
import { JobBoard } from "@/components/JobBoard";
import jobsData from "@/data/jobs.json";

const jobs = jobsData as Job[];

const POST_JOB_WA_NUMBER = "6281234567000";

function buildPostJobLink(): string {
  const message = `Halo Admin Part Time Tamantirto, saya mau pasang loker part time.

Nama usaha:
Posisi:
Lokasi/patokan:
Tipe shift (Weekday Sore/Malam / Weekend Only / Fleksibel Kuliah):
Jam kerja:
Kisaran gaji:
Syarat utama:
Nomor WA yang bisa dihubungi pelamar:`;
  return `https://wa.me/${POST_JOB_WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const postJobHref = buildPostJobLink();
  const businessCount = new Set(jobs.map((job) => job.nama_usaha)).size;
  const flexCount = jobs.filter((job) => job.tipe_shift === "Fleksibel Kuliah").length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#daftar-lowongan"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-4 focus:py-3 focus:text-foreground"
      >
        Lewati ke daftar lowongan
      </a>

      <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20">
        <header className="pt-5 sm:pt-8">
          <div className="flex items-end justify-between gap-4 border-b border-border-strong pb-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <Image
                src="/logo-part-time-tamantirto.png"
                alt="Logo Part Time Tamantirto"
                width={255}
                height={250}
                priority
                className="h-12 w-auto sm:h-14"
              />
              <div>
                <p className="font-serif text-[1.35rem] leading-none tracking-tight text-foreground sm:text-[1.55rem]">
                  Part Time Tamantirto
                </p>
                <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
                  Papan loker lokal
                </p>
              </div>
            </div>
            <p className="hidden text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted sm:block">
              Tamantirto, Kasihan
            </p>
          </div>
        </header>

        <main id="konten-utama">
          <section
            aria-labelledby="hero-heading"
            className="grid gap-10 border-b border-border-strong pb-10 pt-10 sm:pb-12 sm:pt-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-14 lg:pt-16"
          >
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-accent">
                Untuk mahasiswa UMY &amp; UAA
              </p>
              <h1
                id="hero-heading"
                className="mt-5 max-w-3xl font-serif text-[clamp(2.2rem,7.2vw,4.6rem)] leading-[0.96] tracking-[-0.035em] text-balance text-foreground"
              >
                Kerja part time dekat kampus,{" "}
                <span className="text-accent">pas dengan jam kuliah.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-8 text-muted sm:text-[1.08rem]">
                Lowongan dari usaha sekitar Tamantirto dan Kasihan. Tinggal
                pilih shift yang cocok, lalu hubungi pemilik usaha langsung lewat
                WhatsApp.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <a
                  href="#daftar-lowongan"
                  className="inline-flex min-h-11 items-center justify-center bg-accent px-6 py-3 text-sm font-semibold tracking-[0.01em] text-accent-ink transition-colors duration-150 hover:bg-[#184a3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Lihat lowongan
                </a>
                <p className="text-sm leading-6 text-muted">
                  {jobs.length} lowongan dari {businessCount} usaha lokal
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-2">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Cara kerjanya
              </p>
              <ol className="mt-5 m-0 list-none divide-y divide-border p-0">
                <li className="flex gap-4 py-4">
                  <span className="w-5 pt-0.5 font-serif text-lg leading-none text-accent">
                    1
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Pilih shift yang masuk akal
                    </p>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Saring sore/malam, akhir pekan, atau yang fleksibel ikut
                      kuliah.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4 py-4">
                  <span className="w-5 pt-0.5 font-serif text-lg leading-none text-accent">
                    2
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Baca detailnya apa adanya
                    </p>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Lokasi patokan, jam kerja, gaji, dan syarat ditulis jelas.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4 py-4">
                  <span className="w-5 pt-0.5 font-serif text-lg leading-none text-accent">
                    3
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Chat pemilik usaha langsung
                    </p>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      Pesan WhatsApp sudah disiapkan, tinggal kirim.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="mt-2 text-sm leading-6 text-muted">
                <span className="font-semibold text-foreground">{flexCount} lowongan</span>{" "}
                bisa menyesuaikan jadwal kuliah.
              </p>
            </div>
          </section>

          <JobBoard jobs={jobs} />
        </main>

        <footer className="mt-8 border-t border-border-strong pt-8 sm:mt-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-xl">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Untuk pemilik usaha
              </p>
              <h2 className="mt-3 font-serif text-2xl tracking-tight text-foreground sm:text-3xl">
                Butuh tenaga part time dari sekitar kampus?
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                Tulis detail lowongannya lewat WhatsApp. Kami pasang gratis
                supaya bisa ditemukan mahasiswa Tamantirto.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a
                href={postJobHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center border border-foreground px-6 py-3 text-sm font-semibold tracking-[0.01em] text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
              >
                Pasang lowongan lewat WhatsApp
              </a>
              <p className="text-xs leading-5 text-muted">
                Gratis. Pesan ke admin Part Time Tamantirto.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-5 text-xs leading-6 text-muted sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-semibold tracking-[0.01em] text-foreground">
                Part Time Tamantirto
              </p>
              <p className="mt-1">Info lowongan kerja paruh waktu area Tamantirto, Kasihan.</p>
            </div>
            <p>
              Kontak pemasangan lowongan:{" "}
              <a
                href={postJobHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-accent"
              >
                WhatsApp admin
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
