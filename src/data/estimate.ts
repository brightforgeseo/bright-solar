// Example only. No export revenue or battery discharge is counted.
export function estimate(bill:number, share:number, rate:number, panels:number, daily:number) {
  const size = panels * 0.63;
  const generated = size * daily * 30;
  const daytime = bill / rate * share / 100;
  const used = Math.min(generated, daytime) * 0.8;
  return { size, generated, used, savings: used * rate, limitedByDay: generated >= daytime };
}
