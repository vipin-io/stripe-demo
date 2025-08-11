"use client";
export default function BuyButton() {
  return <button className="px-4 py-2 rounded bg-black text-white"
    onClick={async () => {
      const r = await fetch("/api/checkout", { method: "POST" });
      const { url } = await r.json();
      window.location.href = url;
    }}>Buy – Demo Product</button>;
}
