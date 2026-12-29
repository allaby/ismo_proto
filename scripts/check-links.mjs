import fs from 'node:fs/promises';
import path from 'node:path';

const LINKS_FILE = path.resolve(process.cwd(), 'src/data/links.ts');
const REPORT_FILE = path.resolve(process.cwd(), 'reports/link-check-report.json');
const TIMEOUT_MS = 6000;

/**
 * Extrait les entrées { id, label, domain, url, status } depuis src/data/links.ts
 * sans dépendance externe.
 */
function parseLinksFromSource(source) {
  const entries = [];
  const blockRegex =
    /['"]?([a-z0-9-]+)['"]?\s*:\s*\{([\s\S]*?)\n\s*\},/gi;

  let match;
  while ((match = blockRegex.exec(source)) !== null) {
    const body = match[2];
    const idMatch = body.match(/id:\s*'([^']+)'/);
    const labelMatch = body.match(/label:\s*'([^']+)'/);
    const domainMatch = body.match(/domain:\s*'([^']+)'/);
    const urlMatch = body.match(/url:\s*(?:'([^']+)'|null)/);
    const statusMatch = body.match(/status:\s*'([^']+)'/);

    if (idMatch && statusMatch) {
      entries.push({
        id: idMatch[1],
        label: labelMatch ? labelMatch[1] : idMatch[1],
        domain: domainMatch ? domainMatch[1] : idMatch[1],
        url: urlMatch && urlMatch[1] ? urlMatch[1] : null,
        status: statusMatch[1],
      });
    }
  }
  return entries;
}

async function fetchWithTimeout(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'PortfolioLinkChecker/1.0',
      },
    });
    return {
      ok: response.ok,
      status: response.status,
      finalUrl: response.url,
      redirected: response.redirected,
      error: null,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      finalUrl: url,
      redirected: false,
      error: error?.name === 'AbortError' ? `Timeout (${TIMEOUT_MS}ms)` : String(error?.message || error),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function checkEntry(entry) {
  const startedAt = Date.now();
  let result = await fetchWithTimeout(entry.url, 'HEAD');

  // Certains serveurs refusent HEAD (403/405/501) : repli en GET
  if (!result.ok && (result.status === 405 || result.status === 403 || result.status === 501 || result.status === 0)) {
    result = await fetchWithTimeout(entry.url, 'GET');
  }

  return {
    id: entry.id,
    label: entry.label,
    url: entry.url,
    configuredStatus: entry.status,
    httpStatus: result.status,
    ok: result.ok && result.status >= 200 && result.status < 400,
    redirected: result.redirected,
    finalUrl: result.finalUrl,
    durationMs: Date.now() - startedAt,
    error: result.error,
  };
}

async function main() {
  const source = await fs.readFile(LINKS_FILE, 'utf8');
  const allEntries = parseLinksFromSource(source);
  const activeEntries = allEntries.filter((entry) => entry.status === 'active' && entry.url);

  console.log(`\nVérification des ${activeEntries.length} liens marqués "active" (timeout ${TIMEOUT_MS}ms)...\n`);

  const results = [];
  for (const entry of activeEntries) {
    const check = await checkEntry(entry);
    results.push(check);
    const statusLabel = check.ok ? 'OK' : 'ECHEC';
    const detail = check.error
      ? check.error
      : `HTTP ${check.httpStatus}${check.redirected ? ` -> ${check.finalUrl}` : ''}`;
    console.log(`[${statusLabel}] ${check.label} (${check.url}) — ${detail} (${check.durationMs}ms)`);
  }

  const failures = results.filter((r) => !r.ok);
  const report = {
    checkedAt: new Date().toISOString(),
    totalConfigured: allEntries.length,
    totalActiveChecked: activeEntries.length,
    totalPassed: results.length - failures.length,
    totalFailed: failures.length,
    results,
  };

  await fs.mkdir(path.dirname(REPORT_FILE), { recursive: true });
  await fs.writeFile(REPORT_FILE, JSON.stringify(report, null, 2), 'utf8');

  console.log(`\nRapport généré : reports/link-check-report.json`);
  console.log(`Résultat : ${report.totalPassed}/${report.totalActiveChecked} valides, ${report.totalFailed} en échec.\n`);

  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Erreur lors de la vérification des liens :', err);
  process.exit(1);
});
