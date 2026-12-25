/** A short formula for the Moon. Within about 0.35° of Swiss Ephemeris for 2026 to 2046. */

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
  'Uttara Bhadrapada', 'Revati',
]

const J2000 = Date.UTC(2000, 0, 1, 12)
const DAY = 86_400_000
const sin = (deg: number) => Math.sin((deg * Math.PI) / 180)
const turn = (deg: number) => ((deg % 360) + 360) % 360

export function moonAt(time: number) {
  const days = (time - J2000) / DAY
  const anomaly = 134.963 + 13.064993 * days
  const fromSun = 297.85 + 12.190749 * days
  const sunAnomaly = 357.529 + 0.98560028 * days
  const node = 93.272 + 13.22935 * days

  const moon = turn(
    218.316 + 13.176396 * days +
      6.289 * sin(anomaly) + 1.274 * sin(2 * fromSun - anomaly) + 0.658 * sin(2 * fromSun) +
      0.214 * sin(2 * anomaly) - 0.186 * sin(sunAnomaly) - 0.114 * sin(2 * node),
  )
  const sun = turn(280.46 + 0.9856474 * days + 1.915 * sin(sunAnomaly) + 0.02 * sin(2 * sunAnomaly))
  const sky = turn(moon - (23.853 + (days / 365.25) * 0.013972))
  const star = Math.floor(sky / (360 / 27))

  /** 0 is new moon, 180 is full moon. */
  return { days, moon, sky, star, name: NAKSHATRAS[star], phase: turn(moon - sun) }
}
