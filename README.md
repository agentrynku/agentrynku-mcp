# Agent Rynku MCP: Warsaw Stock Exchange data for agents

[![npm](https://img.shields.io/npm/v/agentrynku-mcp)](https://www.npmjs.com/package/agentrynku-mcp)
[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-pl.agentrynku%2Fgpw-blue)](https://registry.modelcontextprotocol.io/v0.1/servers?search=pl.agentrynku%2Fgpw)
[![mcprush grade](https://mcprush.com/badge/agent-rynku-warsaw-stock-exchange-gpw-data-fo-mcp/card.svg)](https://mcprush.com/to/agent-rynku-warsaw-stock-exchange-gpw-data-fo-mcp?ref=badge)

Use GPW company financials through a hosted MCP server, without creating an account. [Agent Rynku](https://agentrynku.pl/en/mcp) returns report periods, currency, sources and quality checks. Missing data is explicit.

Documentation with parameters and real responses for every public tool: [agentrynku.pl/docs](https://agentrynku.pl/docs).

## Connect without an API key

The hosted endpoint supports Streamable HTTP, including stateless MCP `2026-07-28` and legacy clients negotiating `2025-11-25` or `2025-06-18` through `initialize`:

```text
https://agentrynku.pl/api/mcp
```

For clients that read this configuration format:

```json
{
  "mcpServers": {
    "agentrynku": {
      "type": "http",
      "url": "https://agentrynku.pl/api/mcp"
    }
  }
}
```

For clients that launch a local command, this package bridges stdio to the hosted server using the legacy MCP transport in [mcp-remote](https://www.npmjs.com/package/mcp-remote). Requires Node 20.18.1 or newer:

```json
{
  "mcpServers": {
    "agentrynku": {
      "command": "npx",
      "args": ["-y", "agentrynku-mcp"]
    }
  }
}
```

No Authorization header or environment variable is needed for public data.

## Public tools

| Tool | What it returns | Request limit |
|---|---|---|
| `search_gpw_companies` | GPW companies by name, ticker, alias or ISIN, with canonical symbols and company URLs | 20 results |
| `get_quarterly_kpis` | Quarterly financials, reporting scope, currency, units, sources and quality gates | 20 quarters |
| `get_financial_ratios` | Quarterly margins and equity/assets, with formulas and reasons for unavailable values | 20 quarters |
| `get_public_earnings_calendar` | Known scheduled reports across GPW or a list of symbols, with source and fetch date | 90 days, 100 events, 1-8 symbols when specified |
| `get_public_price_history` | Stored daily GPW OHLCV with source, dates, scale and truncation; no supplier fetch on demand | 1-3650 calendar days, 500 candles |
| `get_public_dividends` | Known WZA resolutions and qualified issuer decisions, including interim dividends, with component amounts, currency, dates and source | 100 events |

Start with: "Find KGHM and show its latest quarterly results with report sources." Then ask for the EBITDA margin or the next 30 days of scheduled GPW reports.

A direct public call using the legacy HTTP format:

```bash
curl -sS https://agentrynku.pl/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_quarterly_kpis","arguments":{"symbol":"KGHM","quartersBack":1}}}'
```

For clients implementing MCP `2026-07-28` directly, each request includes `MCP-Protocol-Version`, `MCP-Method` and `params._meta`. Tool calls also include `MCP-Name`, matching `params.name`. Use `server/discover`, `tools/list` and `tools/call` over POST. For example:

```bash
curl -sS https://agentrynku.pl/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H 'MCP-Protocol-Version: 2026-07-28' \
  -H 'MCP-Method: tools/call' \
  -H 'MCP-Name: get_quarterly_kpis' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientCapabilities":{}},"name":"get_quarterly_kpis","arguments":{"symbol":"KGHM","quartersBack":1}}}'
```

A successful response has `result.resultType: "complete"`. Existing legacy configurations continue to work. The npm bridge uses the pinned `mcp-remote` 0.19.0.

Coverage is incomplete. An empty calendar or dividend response indicates no matching records in the available data. An approved dividend resolution or a passed payment date does not establish payment. Financial ratios use individual quarterly reports, with scope stated per row. Public KPIs cover issuer sources; keyed KPIs may include additional data. Stored daily GPW equity price history excludes indices, ETFs and bonds. Price responses include source, stored-series update time, actual candle dates and per-candle adjustment metadata. Unknown scale and null currency mean unrecorded metadata. Adjusted history may change after splits or dividends. The response identifies truncated results and missing data.

## Additional tools with a key

Portfolio, alerts, forecasts, intraday quotes and other functions require a free account. In Claude and ChatGPT, add the connector and sign in when it asks (OAuth). In other clients, use an API key from [settings](https://agentrynku.pl/settings/integracje). OAuth discovery (`tools/list`) can include account read and write tools before their scopes have been granted, including after sign-in. Execution requires the appropriate granted scopes. For HTTP account calls without credentials, the server generally returns HTTP 401 with an OAuth challenge. Legacy ChatGPT connections can receive a sign-in prompt in an HTTP 200 tool result. The stdio bridge without a key rejects account calls locally with JSON-RPC error `-32001`. The [live catalog](https://agentrynku.pl/docs/katalog) is generated from the server registry; [TOOLS.md](TOOLS.md) is a snapshot of it.

With a key, an agent can also save, edit and monitor the user's own thesis for a company: `set_thesis` (create, edit or clear), `get_my_theses` (state, state history, pending post-report reviews), `confirm_thesis_review`, and thesis alerts in `get_alerts` with `kind`.

For HTTP, add `Authorization: Bearer YOUR_KEY`. For the stdio bridge, add:

```json
"env": { "AGENTRYNKU_API_KEY": "YOUR_KEY" }
```

On startup with a supplied key, the bridge calls `get_spot_price` for WIG20 to detect a rejected key. This call can consume one MCP unit from your available account allowance or prepaid balance. The startup check is skipped without a key. Keep keys private because scopes can permit both reads and related writes.

## Limits and prepaid

Public calls have a separate daily allowance, reset at midnight in Europe/Warsaw. Discovery (`initialize`, `server/discover`, `tools/list`) does not consume units. The anonymous allowance is counted per source address. Changing User-Agent does not renew it.

| Access | Public calls/day | MCP account units |
|---|---:|---:|
| Anonymous | 200 | No account allowance |
| FREE | 1,000 | 30/day, up to 300/month |
| PRO trial | 1,000 | 300/day |
| Paid PRO | 1,500 | 10,000/month |

Five public tools remain in the daily public allowance when authenticated. `get_quarterly_kpis` is the exception: without a key it uses the public allowance, with an authenticated connection it returns fuller data and consumes MCP units. The PRO trial uses the 300-unit daily allowance instead of a monthly allowance. The paid PRO subscription limits apply after the first payment. An active positive prepaid balance raises the authenticated public daily cap to 1,500, including on FREE or during the PRO trial. Requests are also rate limited and have response-size limits; HTTP 429 includes `Retry-After`.

### MCP unit tariff

| Tool or scope | Units |
|---|---:|
| Standard account tool | 1 |
| `get_intraday_quote` | 1 per call, up to 10 symbols |
| `get_mcp_usage` | 0 |
| `get_earnings_deepdive`, `compare_symbols`, `get_drivers` | 1 per unique valid symbol (minimum 1) |
| `rank_gpw_session_moves`, `get_stock_rankings`, `screen_stocks`, `rank_revenue_growth`, `whats_moving_now` | 10 |
| `sector_pulse_pl` with `universe=all_covered`, omitted or invalid `universe` | 10 |
| `get_market_anomalies` with `symbolsScope=all_covered` | 10 |
| `find_dip_candidates`, `find_overheat_candidates` with `scope=universe` | 10 |
| `query_companion` | 1 MCP unit from the plan allowance plus 1 AI message |

Call `get_mcp_usage` to see the remaining plan units, prepaid balance and daily public-tool limit. It is free and works when the allowance is exhausted.

Multi-company request caps are 20 symbols for `get_earnings_deepdive` and `get_drivers`, 10 for `get_intraday_quote` and `compare_symbols`. External clients can read up to 30 days of ESPI announcements, 90 days of news and 30 days of historical rankings. The response identifies an older range that was trimmed.

### Prepaid MCP units

Top up in [account usage](https://agentrynku.pl/usage) without changing your subscription. The price is PLN 1 for 250 units, with a minimum top-up of PLN 9 for 2,250 units (PLN 20 buys 5,000 units). Payment is by BLIK, with no automatic renewals. Balance does not expire. With an active positive balance, prepaid provides PRO access to MCP data tools within your granted scopes. It covers external MCP data tools only, excludes `query_companion` and does not upgrade the web app. Paid PRO uses its monthly plan allowance first and prepaid if the allowance cannot cover the request. The PRO trial uses its 300-unit daily plan allowance first, then prepaid if the daily allowance cannot cover the request. FREE accounts use their daily and monthly plan allowance first, then prepaid if a request does not fit in it. A single request must fit entirely within one of the eligible allowances or the wallet balance. Public data tools still use their separate daily limits.

### When an allowance runs out

In the legacy JSON-RPC error format, limit refusals have code `-32000` and details such as `category`, `used`, `limit`, `resetAt`, and `upgradeUrl` where applicable. A prepaid refusal has category `mcp_prepaid`, `requested` and `remaining`. `resetAt` gives the renewal time of the plan allowance. If `retryable: false` is present, wait for the allowance to renew or increase, or for a blocked wallet to be unlocked. `resumeUrl` directs the user to manage access. If `maxSymbols` is returned, a changed request with no more than that many symbols may fit the available allowance. In stateless HTTP, a public tool refusal can also appear as `result.isError` with explanatory text. For HTTP 429, respect `Retry-After`.

See [pricing](https://agentrynku.pl/cennik) and [account usage](https://agentrynku.pl/usage) for current limits and balance.

The server does not place orders or connect to a brokerage account. Source reports and many tool descriptions are in Polish. [English setup guide](https://agentrynku.pl/en/mcp), [Polish guide](https://agentrynku.pl/mcp), [methodology](https://agentrynku.pl/metodologia), [issues](https://github.com/agentrynku/agentrynku-mcp/issues).

## Po polsku

Dane GPW dla agenta bez konta i klucza: wyszukiwanie spółek, wyniki kwartalne, marże, publiczny kalendarz raportów, znane uchwały dywidendowe WZA i dzienna historia cen z bazy. Podłącz klienta do `https://agentrynku.pl/api/mcp` bez nagłówka Authorization albo uruchom `npx -y agentrynku-mcp`.

Portfel, alerty, prognozy i notowania intraday wymagają konta: w Claude i ChatGPT logowania przez OAuth, w innych klientach klucza API. Dzienny limit publiczny wynosi 200 wywołań bez konta, 1000 w FREE i trialu PRO oraz 1500 w płatnym PRO i przy aktywnym portfelu prepaid z dodatnim saldem. `get_quarterly_kpis` z kluczem zużywa jednostki MCP i zwraca szersze dane. Pula konta to 30 jednostek dziennie, do 300 miesięcznie, w FREE, 300 dziennie w trialu PRO i 10 000 miesięcznie w PRO. Zwykłe narzędzia kosztują 1 jednostkę, `get_intraday_quote` 1 za całe wywołanie (do 10 spółek), narzędzia wielu spółek po 1 za unikalny symbol, a szerokie skany 10 jednostek zgodnie z tabelą taryfy. Ile zostało, sprawdzisz bezpłatnie narzędziem `get_mcp_usage`.

Prepaid: 250 jednostek za złotówkę, minimum 9 zł (2250 jednostek), 20 zł za 5000 jednostek. Saldo nie wygasa, daje dostęp do danych MCP PRO w zakresie posiadanych uprawnień, bez zmiany planu portalu. `query_companion` zużywa jedną jednostkę z puli planu oraz jedną wiadomość AI i jest poza prepaid. PRO i trial PRO zużywają najpierw odpowiednio miesięczną i dzienną pulę planu, a prepaid, gdy pula nie wystarcza na całe żądanie. FREE zużywa najpierw pulę planu (dzienną i miesięczną), a prepaid, gdy żądanie się w niej nie mieści. Koszt jednego żądania musi zmieścić się w całości w jednej dostępnej puli lub saldzie portfela. `retryable: false` oznacza oczekiwanie na odnowienie lub zwiększenie puli albo odblokowanie portfela. `resumeUrl` prowadzi do zarządzania dostępem, a `maxSymbols` wskazuje dopuszczalny rozmiar zmniejszonego żądania. Klient stdio z kluczem może zużyć jedną jednostkę przy starcie na sprawdzenie WIG20. [Instrukcja](https://agentrynku.pl/mcp), [zużycie i doładowanie](https://agentrynku.pl/usage).

## Verification

In this repository, after `npm ci`, run `npm run test:live` to check the live HTTP endpoint and the stdio bridge without a key. It reads public KGHM results, checks that a private write is rejected, and tests stateless HTTP discovery, a public call and a mismatched-header refusal. Run `node --test test/bridge-local.mjs test/docs-refresh.mjs` for loopback tests, including the bridge with a synthetic key. To test a development endpoint: `npm run test:live -- http://localhost:3104/api/mcp`.

## License

The bridge code and documentation are MIT licensed. Data returned by the server is subject to the [Agent Rynku terms](https://agentrynku.pl/regulamin).


### 1.2.1: original report files

The keyed `get_report_event` response includes `zdarzenie.zrodla[].zalaczniki` with `{nazwa, url}` for original issuer attachments linked to that report event. An empty list means no valid attachment links are recorded; use the source `url` as a communication page when available. This is not a PDF/Word export of Agent Rynku analysis. The tool still requires an API key with `read:portfolio` and a company within the account's scope. Public access and transport are unchanged. See the [tool catalog](https://agentrynku.pl/docs/katalog).


### 1.2.2: source page alongside file links

Always include the report's recorded source communication page alongside attachment links. If a direct file does not open, users can download through that page. Copy each attachment URL exactly, including underscores and query parameters. Agent Rynku web and Telegram chat render original file names and URLs from tool results directly. Requests combining analysis with original files retain the analysis and add the source links. This documentation patch leaves the MCP response fields, access rules and transport unchanged.


### 1.2.5: sign-in and daily limits

Documentation only. In Claude and ChatGPT the account tools are available after OAuth sign-in; other clients keep using an API key. Documented OAuth sign-in, account tool discovery and daily limits for public data tools. The stdio bridge and transport are unchanged.

### 1.2.6: MCP unit tariff and prepaid

Updated the usage contract, catalog snapshot and direct MCP `2026-07-28` example. Updated the stdio bridge dependency to `mcp-remote` 0.19.0, retaining the legacy transport for existing configurations.
