# Tools / Narzędzia

94 tools in the regular-account catalog on 2026-12-20, with short Polish summaries from [the live catalog](https://agentrynku.pl/docs/katalog). Six tools are public. `API key` means an API key or OAuth sign-in, with access filtered by granted scopes. Anonymous discovery can also list account tools, including OAuth-protected writes; listing a tool does not grant permission to run it. `get_quarterly_kpis` uses the daily public allowance anonymously and the MCP unit allowance when authenticated. See [README.md](README.md#limits-and-prepaid) for tariffs and allowances.

## Notowania i rynek

| Tool | Access | Opis (PL) |
|---|---|---|
| `compare_symbols` | API key | Porównanie 2-10 spółek obok siebie. W PRO także opis P/E spółek GPW na tle własnej historii, bez prognozy kursu. |
| `get_cross_market_peers` | API key | Zagraniczne odpowiedniki są niedostępne w produkcie GPW-only. Narzędzie zwraca pustą listę i wyjaśnienie polityki rynku. |
| `get_dividends` | API key | Historia i znane przyszłe dywidendy spółki, z kwotą, datą, źródłem i świeżością. |
| `get_intraday_candles` | API key | Świece godzinowe z bieżącej i poprzednich sesji. |
| `get_intraday_quote` | API key | Kwotowanie w trakcie sesji: cena, otwarcie, zakres dnia, zmiana wobec zamknięcia. |
| `get_market_anomalies` | API key | Ruchy cen odstające od zwykłej zmienności spółki, wyłapane automatycznie. Zakres all_covered obejmuje do 150 aktywnych spółek GPW wybranych według średniego dziennego obrotu. |
| `get_price_series` | API key | Świece dzienne lub śróddzienne OHLC i zmienność zrealizowana do analizy ryzyka, stop-lossów i wielkości pozycji. |
| `get_public_price_history` | Public | Dzienna historia cen GPW z bazy. days określa okno kalendarzowe (do 3650 dni), limit liczbę ostatnich świec (do 500). Dane zawierają źródło, daty, skalę cen i informację o przycięciu. |
| `get_spot_price` | API key | Jedna bieżąca cena instrumentu, z informacją, czy pochodzi z zamknięcia, czy z opóźnionego kwotowania w trakcie sesji. Także miedź COMEX, srebro i USD/PLN. |
| `rank_gpw_session_moves` | API key | Największe wzrosty i spadki akcji GPW i NewConnect od poprzedniego zamknięcia, z progiem procentowym, czasem kursu i pokryciem rynku. |
| `search_gpw_companies` | Public | Wyszukiwanie spółek GPW po nazwie, tickerze, aliasie lub ISIN, bez konta i klucza. |
| `sector_pulse_pl` | API key | Puls sektorów GPW z datą sesji, pokryciem bieżącej lub ostatniej sesji i informacją o różnicy dat sektorów oraz indeksów. |
| `whats_moving_now` | API key | Co się dziś rusza na rynku - największe zmiany sesji. Skan anomalii obejmuje do 150 spółek wybranych według średniego dziennego obrotu. |

## Raporty i komunikaty spółek

| Tool | Access | Opis (PL) |
|---|---|---|
| `get_analyst_reports` | API key | Raporty analityczne PWPA o spółce z 90 dni: data, dom maklerski, źródło i odnośniki, bez rekomendacji i ceny docelowej. |
| `get_company_analysis` | API key | Podgląd analizy fundamentalnej spółki. Pełna treść jest dostępna w PRO. |
| `get_company_dossier` | API key | Źródłowa pamięć decyzyjna: trwałe przewagi, słabości, otwarte ryzyka, potwierdzone wzorce i kontekst biznesowy. |
| `get_conference_reminders` | API key | Konferencje wynikowe śledzonych spółek zapowiedziane w depeszach. |
| `get_conference_summary` | API key | Streszczenie konferencji wynikowej: cytaty zarządu, prognozy i sygnały ostrzegawcze. |
| `get_earnings_calendar` | API key | Kalendarz zbliżających się raportów okresowych. |
| `get_earnings_deepdive` | API key | Pogłębione omówienie raportu kwartalnego: co zaskoczyło, co niepokoi, co zapowiedział zarząd. |
| `get_espi_stream` | API key | Strumień komunikatów ESPI całego rynku (all) albo obserwowanych (watched). Okres: dzis, today, 7d lub 30d. Limit 1-50, dalsze wyniki przez nextOffset. |
| `get_financial_ratios` | Public | Marże kwartalne i udział kapitału w aktywach, z formułą, okresem raportu i powodami braku wskaźnika. |
| `get_news_history` | API key | Historia depesz o spółce razem z ich oceną. |
| `get_public_dividends` | Public | Znane uchwały WZA i kwalifikowane decyzje emitentów, w tym zaliczki na dywidendę, z kwotą na składnik, walutą, terminami i źródłem. |
| `get_public_earnings_calendar` | Public | Kalendarz zapowiedzianych raportów GPW na najbliższe 1-90 dni. Opcjonalne symbols to tablica 1-8 tickerów. Bez symbols cały rynek. Limit 1-100, ze źródłem i datą pobrania. |
| `get_quarterly_kpis` | Public | Wyniki kwartalne spółki z oceną jakości i źródłami. Dla dostępnych par danych wstępnych i końcowych podaje obie wartości, daty, źródła i informację o ich porównywalności. |
| `get_report_event` | API key | Jeden raport kwartalny jako zdarzenie: wyniki, reakcja kursu na publikację, rozliczenia, zmiany i otwarte tezy, z wiekiem i źródłem liczb oraz linkami oryginalnych załączników emitenta. |
| `get_wza_summary` | API key | Streszczenie walnego zgromadzenia akcjonariuszy. |

## Oceny i rankingi

| Tool | Access | Opis (PL) |
|---|---|---|
| `find_dip_candidates` | API key | Spadki kursu zestawione z wewnętrzną oceną, średnią z 200 sesji i zmiennością, bez potwierdzonej przewagi w wyborze momentu zakupu. |
| `find_overheat_candidates` | API key | Wzrosty kursu zestawione z wewnętrzną oceną, średnią z 200 sesji i zmiennością, bez potwierdzonej przewagi w wyborze momentu sprzedaży. |
| `get_stock_rankings` | API key | Ranking spółek GPW według wybranego kryterium. |
| `get_sygnal_score` | API key | Ocena Agenta Rynku spółki z GPW: miejsce w rankingu ogólnym (jak na /rankings) albo powód, dla którego spółka jest poza rankingiem. Do tego wymiary z dowodami, w tym płynność pokazywana osobno. |
| `get_top_opportunities` | API key | Ta sama lista spółek spoza portfela co w kafelku Top okazje na pulpicie. |
| `rank_revenue_growth` | API key | Ranking wzrostu przychodów. |
| `rank_thematic` | API key | Ranking spółek w obrębie wybranego motywu inwestycyjnego. |
| `run_predictive_scan` | API key | Skan spółek pod kątem zbliżających się raportów i przewidywanego zaskoczenia. |
| `screen_stocks` | API key | Wyszukiwarka spółek GPW po wskaźnikach. Przy każdym filtrze podaje pokrycie danych: ile spółek oceniono, a ile nie ma danych. Spółki z zawieszonym obrotem są pominięte i wymienione osobno. |

## Prognozy wyników

| Tool | Access | Opis (PL) |
|---|---|---|
| `get_drivers` | API key | Bieżące czynniki makro: surowce, waluty, stopy, nastroje na rynku amerykańskim. |
| `get_evaluation_outcomes` | API key | Rozliczenie dawnych alertów po cenach: co się sprawdziło, a co nie, na tle indeksu. |
| `get_factor_context` | API key | Zmiana wybranego czynnika makro dla spółki z udokumentowanym źródłem i ekspozycją. |
| `get_forecast` | API key | Prognoza wyników spółki na najbliższe kwartały. W PRO także P/E na tle własnej historii spółki: opis wskaźnika, nie prognoza kursu. |
| `get_forecast_accuracy` | API key | Historyczna celność modeli prognostycznych i to, czy model przeszedł bramkę jakości. |
| `macro_attribution` | API key | Co najprawdopodobniej stało za ostatnim ruchem WIG20. |

## Portfel i alokacja

| Tool | Access | Opis (PL) |
|---|---|---|
| `analyze_thesis_exposure` | API key | Rozkład portfela na ogniwa łańcucha wartości AI - gdzie masz ekspozycję, a gdzie dziurę. |
| `confirm_thesis_review` | API key | Potwierdzenie tezy po raporcie bez zmian, jak „Tak, bez zmian” w aplikacji. |
| `get_concentration_risk` | API key | Ile portfela stoi na jednej spółce, sektorze i rynku. |
| `get_my_theses` | API key | Twoje tezy ze spółek z portfela i obserwowanych: stan, warunki, oś czasu i prośba o przegląd po raporcie. |
| `get_portfolio_analytics` | API key | Krzywa kapitału portfela dzień po dniu, ze stopą zwrotu, obsunięciem, zmiennością i porównaniem z WIG-iem lub S&P 500. |
| `get_portfolio_context` | API key | Obraz portfela użytkownika: pozycje, gotówka, watchlista z oceną analityka i powodem obserwacji, cele alokacji. Analiza i wycena wymagają PRO. |
| `get_portfolio_stats` | API key | Statystyki ryzyka i wyniku portfela liczone z historii transakcji. |
| `get_portfolio_value_history` | API key | Historia wartości portfela w czasie. |
| `get_total_portfolio_view` | API key | Portfel zsumowany ze wszystkich rachunków maklerskich, przeliczony na jedną walutę. |
| `modify_holdings` | API key | Ręczna zmiana pozycji w portfelu. |
| `modify_watchlist` | API key | Dodanie lub usunięcie spółki z watchlisty. |
| `recommend_diversification` | API key | Wagi sektorów portfela i sektory poniżej progu udziału. Dobór kandydatów wycofany. |
| `recommend_position_size` | API key | Kalkulator wielkości pozycji z budżetu ryzyka, gotówki, zmienności i limitu koncentracji. Bez prognozy zwrotu. |
| `set_cash_balance` | API key | Ustawienie salda gotówki na rachunku. |
| `set_thesis` | API key | Zapis albo usunięcie Twojej tezy spółki: rodzaj, zdanie i warunki, na tych samych zasadach co edytor w aplikacji. |
| `submit_portfolio_snapshot` | API key | Wgranie stanu rachunku z zewnętrznego brokera. |
| `suggest_order_size` | API key | Wielkość zlecenia z uwzględnieniem dostępnej gotówki na konkretnym rachunku. |

## Transakcje i podatki

| Tool | Access | Opis (PL) |
|---|---|---|
| `analyze_trade_outcome` | API key | Rozliczenie pojedynczej transakcji: co wyszło, a co nie. |
| `find_tlh_opportunities` | API key | Pozycje ze stratą, którą da się odliczyć od podatku w tym roku. |
| `get_realized_pnl` | API key | Zrealizowany wynik od początku roku i okazje do rozliczenia strat podatkowych. |
| `get_transaction_history` | API key | Historia transakcji użytkownika, od najnowszej. |
| `submit_broker_transactions` | API key | Wgranie historii transakcji do rozliczeń i podatków. |

## Sygnały, alerty i zdarzenia

| Tool | Access | Opis (PL) |
|---|---|---|
| `cancel_priced_event` | API key | Odwołanie śledzonego zdarzenia. |
| `create_decision_rule` | API key | Utworzenie reguły decyzyjnej, która ma pilnować warunku za Ciebie. |
| `delete_decision_rule` | API key | Usunięcie reguły decyzyjnej. |
| `get_activity_feed` | API key | Ostatnie zdarzenia na Twoim koncie. |
| `get_alerts` | API key | Alerty dostarczone temu użytkownikowi: depesze, tezy, reguły i alarmy cen, z filtrami po spółce, rodzaju, klasyfikacji i rynku. |
| `get_dividend_settlement_history` | API key | Rozliczenie własnej śledzonej dywidendy: bieżąca wersja i wcześniejsze korekty. |
| `get_my_alert_performance` | API key | Skuteczność alertów, które dostałeś: ile się sprawdziło. |
| `get_priced_events` | API key | Lista śledzonych zdarzeń wycenionych. |
| `historical_event_hit_rate` | API key | Jak podobne zdarzenia wpływały na cenę w przeszłości. |
| `list_decision_rule_proposals` | API key | Propozycje reguł decyzyjnych wynikające z Twojego zachowania. |
| `list_decision_rules` | API key | Lista Twoich reguł decyzyjnych. |
| `list_webhook_events` | API key | Zdarzenia z webhooka - do sprawdzenia, czy TradingView dochodzi do Agenta Rynku. |
| `resolve_priced_event_now` | API key | Natychmiastowe rozliczenie zdarzenia po bieżącej cenie. |
| `submit_alert_feedback` | API key | Ocena alertu - ten sam sygnał, co kciuki w Telegramie. |
| `track_priced_event` | API key | Zapisanie zdarzenia, którego wpływ na cenę chcesz rozliczyć później. |
| `update_decision_rule` | API key | Zmiana reguły decyzyjnej. |
| `update_priced_event` | API key | Zmiana szczegółów śledzonego zdarzenia. |

## Ryzyko rynkowe

| Tool | Access | Opis (PL) |
|---|---|---|
| `get_event_risks` | API key | Kalendarz zdarzeń makro, które mogą poruszyć rynkiem. |
| `get_risk_dashboard` | API key | Zbiorczy obraz ryzyka rynkowego: jego poziom i aktywne motywy razem. |
| `get_risk_regime` | API key | Ryzyko rynkowe: aktualna ocena pasma albo jawny brak używalnych danych. |
| `get_risk_themes` | API key | Motywy ryzyka aktywne w tej chwili. |

## Obligacje Catalyst

| Tool | Access | Opis (PL) |
|---|---|---|
| `calculate_early_redemption` | API key | Rachunek opłacalności wcześniejszego wykupu obligacji. |
| `get_bond_series` | API key | Wyszukiwanie serii obligacji z Catalyst po emitencie, marży i terminie wykupu. |

## Konto i odprawa

| Tool | Access | Opis (PL) |
|---|---|---|
| `get_daily_brief` | API key | Odprawa na dziś: co się zmieniło w Twoim portfelu i na watchliście. |
| `modify_chat_settings` | API key | Ustawienia powiadomień: próg istotności, kanały, wyciszone klasy alertów. |
| `modify_profile` | API key | Zmiana profilu inwestora. |
| `query_companion` | API key | Zapytanie do asystenta Agenta Rynku w języku naturalnym. |
| `set_agent_prefs` | API key | Ustawienia zachowania agenta. |
| `submit_feature_request` | API key | Zgłoszenie błędu, pomysłu albo brakujących danych do zespołu Agenta Rynku. |
