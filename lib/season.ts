// Seasonal styling switches on and off by date, so nobody has to remember to remove it.
// Christmas runs December 1 through January 1 (church local time, America/Chicago).
export function isChristmasSeason(now: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const month = Number(parts.find(p => p.type === 'month')?.value);
  const day = Number(parts.find(p => p.type === 'day')?.value);
  return month === 12 || (month === 1 && day === 1);
}

// Same rule, run in the browser before first paint so statically built pages follow the calendar too.
export const seasonScript = `(function(){try{var d=new Date(),m=d.getMonth(),y=d.getDate();if(m===11||(m===0&&y===1))document.documentElement.setAttribute('data-season','christmas');}catch(e){}})();`;
