"use client";

import { useMemo, useState } from "react";
import type { Job, TipeShift } from "@/types/job";
import { JobCard } from "@/components/JobCard";

type FilterValue = "Semua" | TipeShift;

const FILTERS: { label: string; value: FilterValue; note: string }[] = [
  { label: "Semua", value: "Semua", note: "semua lowongan" },
  { label: "Sore / malam", value: "Weekday Sore/Malam", note: "setelah jam kuliah" },
  { label: "Akhir pekan", value: "Weekend Only", note: "Sabtu atau Minggu" },
  { label: "Fleksibel", value: "Fleksibel Kuliah", note: "bisa atur jadwal" },
];

interface JobBoardProps {
  jobs: Job[];
}

export function JobBoard({ jobs }: JobBoardProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("Semua");

  const counts = useMemo(() => {
    const map = new Map<FilterValue, number>();
    map.set("Semua", jobs.length);
    for (const job of jobs) {
      map.set(job.tipe_shift, (map.get(job.tipe_shift) ?? 0) + 1);
    }
    return map;
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    if (activeFilter === "Semua") return jobs;
    return jobs.filter((job) => job.tipe_shift === activeFilter);
  }, [activeFilter, jobs]);

  const activeLabel =
    FILTERS.find((filter) => filter.value === activeFilter)?.label ?? "Semua";

  return (
    <section
      id="daftar-lowongan"
      aria-labelledby="daftar-lowongan-heading"
      className="scroll-mt-6 pt-10 sm:pt-12"
    >
      <div className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-muted">
            Daftar lowongan
          </p>
          <h2
            id="daftar-lowongan-heading"
            className="mt-3 font-serif text-[2rem] leading-[1.05] tracking-tight text-foreground sm:text-[2.35rem]"
          >
            Pilih yang pas dengan jadwalmu.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
            Semua lowongan di sini berada di area Tamantirto dan sekitarnya,
            jadi tetap dekat dari kampus.
          </p>
        </div>

        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Saring berdasarkan shift
              </p>
              <div
                className="mt-3 flex flex-wrap gap-x-5 gap-y-2"
                role="group"
                aria-label="Saring berdasarkan tipe shift"
              >
                {FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.value;
                  const count = counts.get(filter.value) ?? 0;
                  return (
                    <button
                      key={filter.value}
                      type="button"
                      onClick={() => setActiveFilter(filter.value)}
                      aria-pressed={isActive}
                      className={[
                        "group inline-flex min-h-11 items-center gap-2 border-b-2 pb-1 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background",
                        isActive
                          ? "border-accent font-semibold text-foreground"
                          : "border-transparent text-muted hover:border-border-strong hover:text-foreground",
                      ].join(" ")}
                    >
                      <span>{filter.label}</span>
                      <span
                        className={[
                          "text-xs tabular-nums",
                          isActive ? "text-accent" : "text-muted",
                        ].join(" ")}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-sm text-muted" aria-live="polite">
              Menampilkan{" "}
              <span className="font-semibold tabular-nums text-foreground">
                {filteredJobs.length}
              </span>{" "}
              dari {jobs.length} lowongan
            </p>
          </div>

          <div className="mt-8">
            {filteredJobs.length === 0 ? (
              <div className="border border-dashed border-border px-6 py-12">
                <p className="font-serif text-2xl tracking-tight text-foreground">
                  Belum ada lowongan untuk filter ini.
                </p>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                  Coba pilih filter lain. Lowongan baru akan muncul di sini saat
                  ada usaha yang memasang.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilter("Semua")}
                  className="mt-6 inline-flex min-h-11 items-center border border-foreground px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Tampilkan semua lowongan
                </button>
              </div>
            ) : (
              <ul className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-0 border-t border-border p-0 md:grid-cols-2">
                {filteredJobs.map((job) => (
                  <li key={job.id} className="min-w-0">
                    <JobCard job={job} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <p className="mt-6 text-xs leading-6 text-muted">
            Filter aktif: <span className="font-medium text-foreground">{activeLabel}</span>.
            Detail jam kerja dan syarat bisa berbeda, baca tiap lowongan sebelum menghubungi.
          </p>
        </div>
      </div>
    </section>
  );
}
