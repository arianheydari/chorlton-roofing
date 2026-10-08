import { cacheLife } from "next/cache";
import { site } from "./site";

export type Day = { date: string; rain: number; chance: number; gust: number };

// 7-day forecast for Chorlton from Open-Meteo (free, no key).
export async function getForecast(): Promise<Day[] | null> {
  "use cache";
  cacheLife("hours");

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${site.geo.lat}&longitude=${site.geo.lng}` +
    "&daily=precipitation_sum,precipitation_probability_max,wind_gusts_10m_max" +
    "&wind_speed_unit=mph&timezone=Europe%2FLondon&forecast_days=7";

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const { daily } = await res.json();
    return daily.time.map((date: string, i: number) => ({
      date,
      rain: daily.precipitation_sum[i] ?? 0,
      chance: daily.precipitation_probability_max[i] ?? 0,
      gust: Math.round(daily.wind_gusts_10m_max[i] ?? 0),
    }));
  } catch {
    return null;
  }
}
