
import { useState } from "react";
import { phones, formatPrice } from "../../data/phones";
import { GitCompareArrows } from "lucide-react";

export default function Compare() {
  const [first, setFirst] = useState(phones[0].id);
  const [second, setSecond] = useState(phones[1].id);

  const phoneA = phones.find((phone) => phone.id === first);
  const phoneB = phones.find((phone) => phone.id === second);

  const rows = [
    ["Price", formatPrice(phoneA.price), formatPrice(phoneB.price)],
    ["Display", phoneA.display, phoneB.display],
    ["Processor", phoneA.processor, phoneB.processor],
    ["RAM", phoneA.ram, phoneB.ram],
    ["Storage", phoneA.storage, phoneB.storage],
    ["Camera", phoneA.camera, phoneB.camera],
    ["Battery", phoneA.battery, phoneB.battery],
  ];

  return (
    <div className="min-h-screen bg-[#101713] px-5 py-12 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <GitCompareArrows className="mx-auto text-[#43D17D]" size={35} />
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Compare Smartphones
          </h1>
          <p className="mt-3 text-gray-400">
            Compare specifications side by side.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <select
            value={first}
            onChange={(e) => setFirst(e.target.value)}
            className="rounded-xl border border-[#304237] bg-[#1B2920] p-4 text-white outline-none"
          >
            {phones.map((phone) => (
              <option key={phone.id} value={phone.id}>
                {phone.name}
              </option>
            ))}
          </select>

          <select
            value={second}
            onChange={(e) => setSecond(e.target.value)}
            className="rounded-xl border border-[#304237] bg-[#1B2920] p-4 text-white outline-none"
          >
            {phones.map((phone) => (
              <option key={phone.id} value={phone.id}>
                {phone.name}
              </option>
            ))}
          </select>
        </div>

        {first === second ? (
          <p className="mt-5 rounded-xl bg-yellow-500/10 p-4 text-center text-sm text-yellow-300">
            Select two different phones to compare them.
          </p>
        ) : (
          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#304237]">
            <div className="grid min-w-[520px] grid-cols-3 bg-[#1B2920] p-5">
              <div className="text-sm font-bold text-gray-400">Feature</div>
              <div className="font-bold">{phoneA.name}</div>
              <div className="font-bold">{phoneB.name}</div>
            </div>

            {rows.map(([label, valueA, valueB]) => (
              <div
                key={label}
                className="grid min-w-[520px] grid-cols-3 border-t border-[#304237] p-5"
              >
                <span className="text-sm text-gray-400">{label}</span>
                <span className="text-sm">{valueA}</span>
                <span className="text-sm">{valueB}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
