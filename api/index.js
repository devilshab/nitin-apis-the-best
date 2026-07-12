export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const { type, ...params } = req.query;

  const apiMap = {
    number: {
      base: 'https://number2info-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['mobile'],
      key: '@noob11001'
    },
    vehicle: {
      base: 'https://vehicle2info-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['rc'],
      key: '@noob11001'
    },
    vehicle_adv: {
      base: 'https://vehicleto-adavanceinfo-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['rc'],
      key: null
    },
    gmail: {
      base: 'https://gmail-advance-info-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['email'],
      key: 'demo'
    },
    number_adv: {
      base: 'https://number-aadvance-info-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['mobile'],
      key: 'demo'
    },
    github: {
      base: 'https://github2info-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['username'],
      key: null
    },
    ip: {
      base: 'https://ipwho.is/',
      required: ['ip'],
      key: null
    },
    adhaar: {
      base: 'https://adhaar2info-family-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['adhaar'],
      key: '@noob11001'
    },
    paytm: {
      base: 'https://paytm-leakinfo-noobster.com-dashbord63hh7qe4.workers.dev/',
      required: ['info'],
      key: '@noob11001'
    }
  };

  if (!type || !apiMap[type]) {
    return res.status(400).json({ error: 'Invalid type. Use: number, vehicle, vehicle_adv, gmail, number_adv, github, ip, adhaar, paytm' });
  }

  const config = apiMap[type];
  const missing = config.required.filter(p => !params[p]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing: ${missing.join(', ')}` });
  }

  const searchParams = new URLSearchParams();
  if (config.key) searchParams.set('key', config.key);
  config.required.forEach(p => searchParams.set(p, params[p]));
  const targetUrl = config.base + '?' + searchParams.toString();

  try {
    const response = await fetch(targetUrl);
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }
    const cleaned = typeof data === 'object' ? cleanObject(data) : cleanString(data);
    return res.status(200).json(cleaned);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

function cleanObject(obj) {
  if (Array.isArray(obj)) return obj.map(cleanObject);
  if (obj && typeof obj === 'object') {
    const newObj = {};
    for (const [k, v] of Object.entries(obj)) {
      if (isSpamKey(k)) continue;
      newObj[k] = typeof v === 'string' ? cleanString(v) : cleanObject(v);
    }
    return newObj;
  }
  return typeof obj === 'string' ? cleanString(obj) : obj;
}

function isSpamKey(key) {
  const spam = ['Dev', 'Developer', 'channel', 'link', 'telegram', 't.me', 'username', 'user', 'contact', 'support', 'buy', 'dm', 'tg'];
  return spam.some(s => key.toLowerCase().includes(s.toLowerCase()));
}

function cleanString(str) {
  return str
    .replace(/@noob11001/gi, '')
    .replace(/@noonsterbot/gi, '')
    .replace(/https?:\/\/t\.me\/\S+/gi, '')
    .replace(/https?:\/\/\S+\.workers\.dev\S*/gi, '')
    .replace(/channel/gi, '')
    .replace(/link/gi, '')
    .replace(/Dev/gi, '')
    .replace(/Developer/gi, '')
    .replace(/support/gi, '')
    .trim();
}
