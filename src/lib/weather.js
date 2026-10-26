export const LAT=19.2071733,LON=81.7000604,TZ='Asia/Kolkata',TTL=600000,DEADLINE=4500;
export const weatherUrl='https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({latitude:String(LAT),longitude:String(LON),current:'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max',timezone:TZ,forecast_days:'7'});
export function validateWeather(d,now=Date.now()){
 const n=(v,lo,hi)=>typeof v==='number'&&Number.isFinite(v)&&v>=lo&&v<=hi;
 const today=new Date(now+19800000).toISOString().slice(0,10),c=d?.current,x=d?.daily;
 if(d?.timezone!==TZ||d?.utc_offset_seconds!==19800||!c||!x||typeof c.time!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(c.time))throw Error('Incomplete weather');
 if(Number(c.time.slice(11,13))>23||Number(c.time.slice(14,16))>59)throw Error('Invalid clock');
 const age=now-Date.parse(c.time+'+05:30');if(!Number.isFinite(age)||age>10800000||age< -900000||c.time.slice(0,10)!==today)throw Error('Stale weather');
 for(const [key,lo,hi]of [['temperature_2m',-90,65],['apparent_temperature',-100,90],['relative_humidity_2m',0,100],['precipitation',0,1000],['wind_speed_10m',0,500],['is_day',0,1]])if(!n(c[key],lo,hi))throw Error('Invalid weather number');
 if(![0,1].includes(c.is_day)||typeof c.weather_code!=='number'||!Object.hasOwn(WMO,c.weather_code))throw Error('Invalid code');
 for(const key of ['time','weather_code','temperature_2m_max','temperature_2m_min','precipitation_probability_max','sunrise','sunset','uv_index_max'])if(!Array.isArray(x[key])||x[key].length!==7)throw Error('Incomplete days');
 for(let i=0;i<7;i++){
  const day=new Date(Date.parse(today+'T00:00Z')+i*86400000).toISOString().slice(0,10);if(x.time[i]!==day||typeof x.weather_code[i]!=='number'||!Object.hasOwn(WMO,x.weather_code[i]))throw Error('Invalid daily date/code');
  if(!n(x.temperature_2m_max[i],-90,65)||!n(x.temperature_2m_min[i],-90,65)||x.temperature_2m_max[i]<x.temperature_2m_min[i])throw Error('Invalid temperature');
  if(x.precipitation_probability_max[i]!==null&&!n(x.precipitation_probability_max[i],0,100))throw Error('Invalid probability');
  if(x.uv_index_max[i]!==null&&!n(x.uv_index_max[i],0,30))throw Error('Invalid UV');
  for(const key of ['sunrise','sunset'])if(typeof x[key][i]!=='string'||!new RegExp('^'+day+'T([01][0-9]|2[0-3]):[0-5][0-9]$').test(x[key][i])||!Number.isFinite(Date.parse(x[key][i]+'+05:30')))throw Error('Invalid sun time');
 }
 return d;
}
export async function fetchForecast(){const controller=new AbortController();let timer;try{return await Promise.race([(async()=>{const r=await fetch(weatherUrl,{signal:controller.signal});if(!r.ok)throw Error('Weather HTTP');const d=await r.json();if(controller.signal.aborted)throw Error('Aborted');return validateWeather(d);})(),new Promise((_,reject)=>timer=setTimeout(()=>{controller.abort();reject(Error('Deadline'));},DEADLINE))]);}finally{clearTimeout(timer);}}
    // WMO मौसम-कोड → [इमोजी, हिंदी विवरण]
    const WMO = {
      0: ['☀️', 'साफ़ आसमान'], 1: ['🌤️', 'अधिकतर साफ़'], 2: ['⛅', 'आंशिक बादल'], 3: ['☁️', 'घने बादल'],
      45: ['🌫️', 'कोहरा'], 48: ['🌫️', 'धुंध / पाला'],
      51: ['🌦️', 'हल्की बूंदाबांदी'], 53: ['🌦️', 'बूंदाबांदी'], 55: ['🌧️', 'तेज़ बूंदाबांदी'],
      56: ['🌧️', 'जमा देने वाली बूंदाबांदी'], 57: ['🌧️', 'जमा देने वाली बूंदाबांदी'],
      61: ['🌧️', 'हल्की बारिश'], 63: ['🌧️', 'मध्यम बारिश'], 65: ['🌧️', 'तेज़ बारिश'],
      66: ['🌧️', 'जमने वाली बारिश'], 67: ['🌧️', 'जमने वाली बारिश'],
      71: ['🌨️', 'हल्की बर्फबारी'], 73: ['🌨️', 'मध्यम बर्फबारी'], 75: ['❄️', 'भारी बर्फबारी'], 77: ['🌨️', 'बर्फ के दाने'],
      80: ['🌦️', 'हल्की बारिश की फुहारें'], 81: ['🌧️', 'मध्यम बारिश की फुहारें'], 82: ['⛈️', 'तेज़ बारिश की फुहारें'],
      85: ['🌨️', 'बर्फ की बौछारें'], 86: ['🌨️', 'भारी बर्फ की बौछारें'],
      95: ['⛈️', 'आंधी-तूफ़ान (गरज)'], 96: ['⛈️', 'गरज के साथ ओले'], 99: ['⛈️', 'गरज के साथ भारी ओले']
    };
    const wmo = (code) => WMO[code] || ['🌡️', 'बदलता मौसम'];
    const dayName = (iso) => {
      const [y, m, d] = iso.split('-').map(Number);
      return new Intl.DateTimeFormat('hi-IN', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(y, m - 1, d, 12));
    };
    const shortTime = (iso) => (iso || '').length >= 16 ? iso.slice(11, 16) : '';
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    // हवा (किमी/घं) → बीफ़ोर्ट श्रेणी
    function beaufort(kmh) {
      if (kmh < 1) return 0; if (kmh < 6) return 1; if (kmh < 12) return 2;
      if (kmh < 20) return 3; if (kmh < 29) return 4; if (kmh < 39) return 5;
      if (kmh < 50) return 6; if (kmh < 62) return 7; if (kmh < 75) return 8;
      if (kmh < 89) return 9; if (kmh < 103) return 10; return 11;
    }
    function windWord(bf) {
      if (bf <= 1) return 'शांत'; if (bf <= 3) return 'धीमी'; if (bf <= 4) return 'हल्की';
      if (bf <= 6) return 'तेज़'; return 'बहुत तेज़';
    }
    function uvWord(u) {
      if (u == null) return ''; if (u < 3) return 'कम'; if (u < 6) return 'मध्यम';
      if (u < 8) return 'अधिक'; if (u < 11) return 'बहुत अधिक'; return 'ख़तरनाक';
    }
    const SET = {
      thunder: [95, 96, 99], heavyRain: [65, 67, 82],
      lightRain: [51, 53, 55, 56, 57, 61, 66, 80], moderateRain: [63, 81],
      fog: [45, 48], clear: [0, 1], cloudy: [2, 3]
    };
    const has = (set, v) => v != null && set.indexOf(v) !== -1;
    const dedupe = (a) => a.filter((x, i) => a.indexOf(x) === i);
    // मौसम डेटा → व्यावहारिक, वर्गीकृत सलाह (केवल लागू मदें; नदी/झरना परिदृश्य के अनुरूप)
export function buildAdvice(d) {
      const c = d.current || {};
      const days = d.daily || {};
      const curCode = c.weather_code;
      const todayCode = (days.weather_code || [])[0];
      const maxTemp = (days.temperature_2m_max || [])[0];
      const minTemp = (days.temperature_2m_min || [])[0];
      const popToday = (days.precipitation_probability_max || [])[0];
      const uvToday = (days.uv_index_max || [])[0];
      const wind = c.wind_speed_10m == null ? 0 : c.wind_speed_10m;
      const bf = beaufort(wind);
      const code0 = todayCode != null ? todayCode : curCode;
      const isClear = has(SET.clear, code0);
      const isCloudy = has(SET.cloudy, code0);
      const isFog = has(SET.fog, code0) || has(SET.fog, curCode);
      const isThunder = has(SET.thunder, todayCode) || has(SET.thunder, curCode);
      const isHeavyRain = has(SET.heavyRain, todayCode);
      const isLightRain = has(SET.lightRain, todayCode);
      const isModerateRain = has(SET.moderateRain, todayCode);
      const isRain = isLightRain || isHeavyRain || (todayCode >= 51 && todayCode <= 67) || (todayCode >= 80 && todayCode <= 82);

      const outfit = [], plan = [], items = [];
      let alert = null;

      // ⚠️ जोखिम (प्राथमिक, लाल) — केवल वास्तविक कठिन परिस्थिति पर
      if (isThunder) {
        alert = 'आंधी-तूफ़ान (बिजली) — नदी में न उतरें, पेड़ के नीचे न छिपें; स्थानीय चेतावनी और स्थल के निर्देश देखें।';
      } else if (isHeavyRain) {
        alert = 'तेज़ बारिश — मॉडल तेज़ बारिश बताता है; फिसलन वाले किनारे से दूर रहें।';
      } else if (bf >= 7) {
        alert = 'बहुत तेज़ हवा — खुले किनारे, चट्टानों व झंडों से दूर रहें; स्थल के निर्देश देखें।';
      } else if (isRain && bf >= 6) {
        alert = 'बारिश व तेज़ हवा — खुले किनारे व चट्टानों से दूर रहें; यात्रा की वर्तमान स्थिति जाँचें।';
      } else if (maxTemp != null && maxTemp >= 42) {
        alert = 'अत्यधिक तापमान — दोपहर की बाहरी गतिविधियाँ सीमित करें और पानी पिएँ।';
      }

      // 🌂 वर्षा / वर्षा-संभावना
      if (popToday != null && popToday >= 60) {
        outfit.push('बारिश की संभावना अधिक है — छाता या रेनकोट साथ रखें।');
        plan.push('अधिक बारिश में किनारे, नौका व खुले हिस्सों से दूरी बनाएँ।');
        items.push('छाता', 'रेनकोट');
      } else if (popToday != null && popToday >= 30) {
        outfit.push('बादल/हल्की बूंदाबांदी के लिए छाता रखना समझदारी है।');
        items.push('छाता');
      }
      if (isLightRain || isModerateRain) {
        outfit.push(isModerateRain?'मध्यम बारिश — फिसलन से बचने के लिए उपयुक्त जूते पहनें।':'हल्की बारिश — फिसलन के लिए उपयुक्त जूते पहनें।');
        plan.push('खुले स्थानों का अनुभव कमजोर रहेगा; छायादार बिंदुओं से दृश्य लें।');
        items.push('मुड़ने वाला छाता');
      }
      if (isHeavyRain) {
        plan.push('बाहरी गतिविधियाँ टालें; किनारे से दूर रहें।');
        outfit.push('लंबा छाता न लें (हवा में उलट सकता है) — रेनकोट बेहतर।');
        items.push('रेनकोट');
      }
      if (isThunder) {
        plan.push('खुले किनारों से दूर सुरक्षित आश्रय लें; मॉडल संचालन की स्थिति नहीं बताता।');
      }

      // 🌞 गर्मी व यूवी
      if (maxTemp != null && maxTemp >= 35) {
        outfit.push('तापमान ऊँचा — हल्के, साँस लेने वाले कपड़े पहनें।');
        plan.push('दोपहर (12–3 बजे) की धूप टालें और छाया रखें।');
        items.push('पानी', 'टोपी', 'सनस्क्रीन');
      } else if (maxTemp != null && maxTemp >= 32) {
        plan.push('दोपहर की गर्मी से बचें; छायादार समय चुनें।');
        items.push('पानी');
      }
      if (uvToday != null && uvToday >= 5) {
        items.push('सनस्क्रीन', 'धूप-चश्मा', 'टोपी');
        outfit.push('यूवी अधिक — त्वचा की सुरक्षा ज़रूरी।');
      }

      // ❄️ ठंड व तापांतर
      if (maxTemp != null && minTemp != null && (maxTemp - minTemp) > 8) {
        outfit.push('दिन-रात का तापांतर बड़ा — एक जैकेट/स्वेटर रखें।');
      }
      if (maxTemp != null && maxTemp <= 10) {
        outfit.push('ठंड अधिक — गर्म जैकेट व स्कार्फ रखें।');
        items.push('गर्म जैकेट', 'स्कार्फ');
      }

      // 💨 हवा
      if (bf >= 5 && bf <= 6) {
        outfit.push('हवा तेज़ — टोपी उड़ सकती है; ढीली पोशाक न पहनें।');
        plan.push('नौका की अनुमति और संचालन स्थानीय संचालक से जाँचें।');
      }

      // ☁️ साफ़ / बादल
      if (isClear) {
        plan.push('मॉडल साफ़ आसमान बताता है; दृश्य और यात्रा की स्थिति स्थानीय तौर पर जाँचें।');
        items.push('सनस्क्रीन');
      }
      if (isCloudy) {
        plan.push('बादलों में प्रकाश फोटो के लिए उपयोगी हो सकता है; गर्मी, UV और वास्तविक स्थिति देखकर सैर चुनें।');
      }
      if (isFog) {
        plan.push('कोहरे में दूर के दृश्य कम दिखेंगे।');
        items.push('मास्क');
      }

      if (!alert && outfit.length === 0 && plan.length === 0 && items.length === 0) {
        plan.push('वास्तविक मौसम और स्थानीय निर्देश देखकर यात्रा की तैयारी करें।');
      }
      return { alert, outfit, plan, items: dedupe(items) };
    }
export function renderWeather(d) {
      validateWeather(d);
      const c = d.current;
      const [cIcon, cText] = wmo(c.weather_code);
      const days = d.daily;
      const wind = c.wind_speed_10m == null ? 0 : c.wind_speed_10m;
      const bf = beaufort(wind);
      const popToday = (days.precipitation_probability_max || [])[0];
      const uvToday = (days.uv_index_max || [])[0];
      const stats = [
        ['हवा', Math.round(wind) + ' किमी/घं · ' + windWord(bf)],
        ['आज वर्षा', popToday != null ? popToday + '%' : '—'],
        ['यूवी', uvToday != null ? uvToday + ' ' + uvWord(uvToday) : '—'],
        ['नमी', c.relative_humidity_2m != null ? Math.round(c.relative_humidity_2m) + '%' : '—']
      ];
      let html = '<div class="ckw-current">';
      html += '<div class="ckw-main">';
      html += '<span class="ckw-bigicon" aria-hidden="true">' + cIcon + '</span>';
      html += '<div><div class="ckw-cond">' + esc(cText) + '</div>';
      html += '<div class="ckw-temp">' + (c.temperature_2m != null ? Math.round(c.temperature_2m) : '—') + '°C</div>';
      html += '<div class="ckw-feel">अहसास ' + (c.apparent_temperature != null ? Math.round(c.apparent_temperature) : '—') + '°C · मॉडल</div></div></div>';
      html += '<dl class="ckw-stats">';
      stats.forEach(([k, v]) => { html += '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>'; });
      html += '</dl></div>';
      const a = buildAdvice(d);
      html += '<div class="ckw-advice">';
      if (a.alert) html += '<div class="ckw-alert">⚠️ ' + esc(a.alert) + '</div>';
      html += '<div class="ckw-groups">';
      if (a.outfit.length) {
        html += '<div class="ckw-group"><h4>✅ यात्रा-पहनावा</h4><ul>';
        a.outfit.forEach((t) => { html += '<li>' + esc(t) + '</li>'; });
        html += '</ul></div>';
      }
      if (a.plan.length) {
        html += '<div class="ckw-group"><h4>✅ घूमने की योजना</h4><ul>';
        a.plan.forEach((t) => { html += '<li>' + esc(t) + '</li>'; });
        html += '</ul></div>';
      }
      if (a.items.length) {
        html += '<div class="ckw-group"><h4>🎒 साथ रखें</h4><div class="ckw-chips">';
        a.items.forEach((t) => { html += '<span class="ckw-chip">' + esc(t) + '</span>'; });
        html += '</div></div>';
      }
      html += '</div></div>';
      html += '<div class="ckw-days">';
      (days.time || []).forEach((iso, i) => {
        const code = (days.weather_code || [])[i];
        const [dIcon, dText] = wmo(code);
        const max = days.temperature_2m_max ? Math.round(days.temperature_2m_max[i]) : '—';
        const min = days.temperature_2m_min ? Math.round(days.temperature_2m_min[i]) : '—';
        const pop = days.precipitation_probability_max != null ? days.precipitation_probability_max[i] : null;
        const duv = days.uv_index_max != null ? days.uv_index_max[i] : null;
        html += '<div class="ckw-day">';
        html += '<div class="ckw-day-head"><span class="ckw-day-name">' + esc(dayName(iso)) + '</span><span class="ckw-day-icon" aria-hidden="true">' + dIcon + '</span></div>';
        html += '<div class="ckw-day-cond">' + esc(dText) + '</div>';
        html += '<div class="ckw-day-temps"><b>' + max + '°</b><span class="ckw-min">' + min + '°</span></div>';
        html += '<div class="ckw-day-extra">';
        if (pop != null) html += 'वर्षा ' + pop + '%';
        if (duv != null) html += '<span>यूवी ' + duv + '</span>';
        html += '<span>सू.' + shortTime(days.sunrise[i]) + ' / अ.' + shortTime(days.sunset[i]) + '</span>';
        html += '</div></div>';
      });
      html += '</div>';
      html += '<p class="ckw-foot">प्रदाता का समय ' + esc(c.time.replace('T',' ')) + ' · Asia/Kolkata (UTC+5:30) · स्थल पर माप नहीं</p>';
      return html;
    }
