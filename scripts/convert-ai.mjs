import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Mihomo plain names are exact. A leading "+." includes all subdomains.
const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const smartdns = new Set();
const switchy = new Set();
const input = readFileSync(process.argv[2], 'utf8');

for (const [i, line] of input.split(/\r?\n/).entries()) {
  const rule = line.trim().toLowerCase();
  if (!rule || rule.startsWith('#') || rule.startsWith('//')) continue;

  const suffix = rule.startsWith('+.');
  const host = suffix ? rule.slice(2) : rule;
  const parts = host.split('.');
  const smart = suffix ? host : '-.' + host;
  if (smart.length > 253 || parts.length < 2 || !parts.every(p => label.test(p)) ||
      /^\d+$/.test(parts.at(-1))) {
    throw new Error(`Invalid or unsupported rule on line ${i + 1}`);
  }
  smartdns.add(smart);
  switchy.add(suffix ? '*.' + host : host);
}

if (!smartdns.size) throw new Error('Upstream has no rules');

// Validate the entire download before touching the published lists.
mkdirSync('ai', { recursive: true });
writeFileSync('ai/smartdns.list', [...smartdns].join('\n') + '\n');
writeFileSync('ai/switchy.txt', ['[SwitchyOmega Conditions]', ...switchy].join('\n') + '\n');
console.log(`Converted ${smartdns.size} rules for SmartDNS and Switchy.`);
