function howManyTimes(time1, time2) {
  const SEC = 1000, HOUR = 3600 * SEC, HALF = 1800 * SEC;

  const t1 = parseUTC(time1);
  const t2 = parseUTC(time2);
  if (t2 <= t1) return 0; 

  
  const floorHour = t => t - (t % HOUR);

  let count = 0;

  
  for (let H = floorHour(t1); H < t2; H += HOUR) {
    const hr = new Date(H).getUTCHours();           
    const N = (hr % 12) === 0 ? 12 : (hr % 12);     
    const start = Math.max(H, t1);
    const end   = Math.min(H + N * SEC, t2);
    if (end > start) count += Math.floor((end - start) / SEC);
  }

  
  let firstHalf = floorHour(t1) + HALF;             
  if (firstHalf < t1) firstHalf += HOUR;            
  for (let t = firstHalf; t < t2; t += HOUR) count += 1;

  return count;
}


function parseUTC(s) {
  const [date, time] = s.split(' ');
  const [Y, M, D] = date.split('-').map(Number);
  const [h, m, sec] = time.split(':').map(Number);
  return Date.UTC(Y, M - 1, D, h, m, sec);
}
