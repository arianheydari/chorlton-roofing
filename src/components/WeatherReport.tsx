import { getForecast, type Day } from "@/lib/weather";
import { whatsappHref } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const dayName = (date: string, i: number) =>
  i === 0 ? "Today" : new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short" });

function advice(days: Day[]) {
  const windiest = days.reduce((a, b) => (b.gust > a.gust ? b : a));
  const wet = days.filter((d) => d.rain >= 1).length;
  if (windiest.gust >= 40) {
    return `Gusts up to ${windiest.gust} mph on ${dayName(windiest.date, days.indexOf(windiest))}. That is when loose slates and ridge tiles come off. If one is already slipping, get it fixed before then.`;
  }
  if (wet >= 3) {
    return `${wet} wet days ahead. A small leak only gets bigger in weather like this. Send us a photo and we will tell you if it can wait.`;
  }
  return "A drier spell is coming. That makes it a good week for roof work — the best time to get a check before the winter weather.";
}

export async function WeatherReport() {
  const days = await getForecast();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-5">
        <p className="eyebrow flex items-center gap-2 text-patina">
          <span className="pulse-dot size-1.5 rounded-full bg-patina" /> Live forecast · Chorlton M21
        </p>
        <h2 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)]">
          This week&rsquo;s <span className="serif text-copper-hi">roof weather</span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-snug text-fog">
          {days
            ? advice(days)
            : "Manchester weather changes fast. If you have a leak or a loose slate, send us a photo and we will tell you if it can wait."}
        </p>
        <a href={whatsappHref("Hi, here is a photo of my roof:")} target="_blank" rel="noopener" className="btn btn-ghost mt-8">
          <WhatsAppIcon /> WhatsApp us a photo
        </a>
      </div>

      {days && <Chart days={days} />}
    </div>
  );
}

function Chart({ days }: { days: Day[] }) {
  const max = Math.max(8, ...days.map((d) => d.rain));
  return (
    <div className="lg:col-span-7">
      <div className="grid grid-cols-7 gap-1.5 sm:gap-3">
        {days.map((d, i) => (
          <div key={d.date} className="flex flex-col items-center">
            <span className="text-[0.7rem] text-mist tabular-nums sm:text-xs">{d.rain.toFixed(1)}mm</span>
            <div className="relative mt-2 h-40 w-full overflow-hidden rounded-md bg-slate-2 sm:h-52">
              <div
                className="absolute inset-x-0 bottom-0 rounded-md bg-gradient-to-t from-copper-lo to-copper-hi"
                style={{ height: `${Math.max(2, (d.rain / max) * 100)}%` }}
              />
            </div>
            <span className={`mt-3 text-xs font-semibold sm:text-sm ${i === 0 ? "text-chalk" : "text-fog"}`}>
              {dayName(d.date, i)}
            </span>
            <span className="mt-1 text-[0.65rem] text-mist tabular-nums sm:text-xs">{d.chance}%<span className="hidden sm:inline"> rain</span></span>
            <span className={`text-[0.65rem] tabular-nums sm:text-xs ${d.gust >= 40 ? "text-copper-hi" : "text-mist"}`}>
              {d.gust} mph
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-right text-[0.7rem] text-mist">
        Rain per day and top wind gusts. Data: Open-Meteo, updated hourly.
      </p>
    </div>
  );
}
