import Street from "@/components/Street";

/** One building from the homepage street, seen through the lens. `index` follows the order in lib/services. */
export default function StreetView({ index }: { index: number }) {
  return (
    <div aria-hidden className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-full border-[10px] border-ink md:max-w-[21rem]">
      <svg viewBox={`${index * 200 - 52} 88 304 304`} className="block w-full"><Street lit /></svg>
    </div>
  );
}
