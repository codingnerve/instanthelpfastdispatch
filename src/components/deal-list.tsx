"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { categories, formatPounds, percentOff, selectDeals, sorts, type Category, type Sort } from "@/lib/deal-tools";
import { deals, type Deal } from "@/lib/deals";
import { CallButton } from "./call-button";

function DealCard({ deal }: { deal: Deal }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-[6px] border border-navy/20 bg-white">
      <div className="relative aspect-[3/2] bg-cloud">
        <Image
          src={deal.photo}
          alt={deal.photoAlt}
          fill
          sizes="(min-width: 76rem) 24rem, (min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
          placeholder="blur"
          className="object-cover"
        />
        {deal.sample && (
          <span className="absolute top-3 left-3 rounded-[4px] bg-navy px-2.5 py-1 leading-tight font-bold text-white">
            Sample
          </span>
        )}
      </div>
      <div className="flex grow flex-col p-5">
        <h3 className="text-2xl leading-tight text-navy">{deal.title}</h3>
        <p className="mt-1 flex flex-wrap gap-x-2 font-semibold">
          <span>{deal.serves}</span>
          <span aria-hidden>·</span>
          <span>{deal.category}</span>
        </p>
        <p className="mt-2">{deal.includes}</p>
        <p className="mt-auto flex flex-wrap items-baseline gap-x-3 pt-4">
          <span className="text-lg text-soft">
            <span className="sr-only">Usual price </span>
            <s>{formatPounds(deal.was)}</s>
          </span>
          <span className="font-sign text-3xl leading-tight text-navy">
            <span className="sr-only">Deal price </span>
            {formatPounds(deal.now)}
          </span>
          <span className="text-lg font-bold text-orange-deep">{percentOff(deal)}% off</span>
        </p>
        <CallButton label="Call to book" className="mt-4" />
      </div>
    </li>
  );
}

export function DealList() {
  const id = useId();
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<Sort>("price-low");
  const shown = selectDeals(deals, category, sort);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div role="group" aria-label="Type of food" className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className="h-11 cursor-pointer rounded-[5px] border-2 border-navy bg-white px-4 font-bold text-navy transition-colors hover:bg-mist aria-pressed:bg-navy aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor={`${id}-sort`} className="font-bold whitespace-nowrap">
            Sort by
          </label>
          <select
            id={`${id}-sort`}
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-11 rounded-[4px] border-2 border-ink bg-white px-3 text-ink"
          >
            {sorts.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p role="status" className="mt-5">
        {shown.length} {shown.length === 1 ? "deal" : "deals"}
      </p>
      <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </ul>
    </>
  );
}
