import { MapPin, GraduationCap, Languages } from "lucide-react";
import { Endpoint } from "./Endpoint";
import { range } from "./Scene";
import type { Profile } from "@/lib/types";

/** "29" → 29 + "", "15+" → 15 + "+", "5º" → 5 + "º" */
function splitStat(v: string) {
  const m = v.match(/^(\d+)(.*)$/);
  return m ? { n: Number(m[1]), suffix: m[2] } : null;
}

export default function About({ profile }: { profile: Profile }) {
  const words = profile.bio.split(/\s+/);
  const start = 18, end = 50;
  const step = (end - start) / words.length;
  const rows = [
    { icon: MapPin, label: "Localização", value: "São Paulo, SP · Brasil" },
    { icon: GraduationCap, label: "Formação", value: profile.education },
    { icon: Languages, label: "Idiomas", value: profile.languages },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-6 lg:px-16 lg:pt-16">
      <Endpoint path="/about" title="Quem sou" />
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7">
          <h3 className="text-5xl lg:text-6xl font-black text-[#f0f0f0] mb-8 leading-[0.95] tracking-tighter">
            <span className="block overflow-hidden"><span className="s-line block" style={range(9, 18)}>Frontend</span></span>
            <span className="block overflow-hidden"><span className="s-line block text-violet-400" style={range(13, 22)}>Developer</span></span>
          </h3>
          {/* cada palavra acende conforme o scroll avança */}
          <p className="text-[#bbb] leading-relaxed mb-10 max-w-xl">
            {words.map((w, i) => (
              <span key={i} className="s-lit" style={range(start + i * step, start + (i + 1) * step + 2)}>
                {w}{" "}
              </span>
            ))}
          </p>
          <div className="flex flex-col max-w-xl">
            {rows.map(({ icon: Icon, label, value }, i) => (
              <div key={label} className={`s-up row-fill border-t ${i === rows.length - 1 ? "border-b" : ""} border-[#1e1e1e] py-4 flex items-center gap-5`} style={range(50 + i * 4, 58 + i * 4)}>
                <Icon className="text-violet-400 shrink-0" size={15} />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#858585] w-24 shrink-0">{label}</span>
                <span className="font-semibold text-sm">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 lg:self-end flex flex-col items-center gap-6">
          <div className="w-full grid grid-cols-4 divide-x divide-[#1e1e1e]">
            {profile.stats.map((s, i) => {
              const st = splitStat(s.value);
              return (
                <div key={s.label} className="s-pop text-center px-2" style={range(58 + i * 3, 66 + i * 3)}>
                  <span className="sr-only">{`${s.value} ${s.label}`}</span>
                  <div aria-hidden className="text-3xl font-black text-violet-400 leading-none mb-1 tabular-nums">
                    {st ? (
                      <>
                        {/* conta de 0 até o valor junto com o scroll (CSS @property, sem JS) */}
                        <span className="count s-count" data-to={st.n} style={range(58 + i * 3, 76, { "--to-n": st.n })} />
                        {st.suffix}
                      </>
                    ) : (
                      s.value
                    )}
                  </div>
                  <div aria-hidden className="font-mono text-[9px] uppercase tracking-widest text-[#858585]">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
