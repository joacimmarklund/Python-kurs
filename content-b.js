/* Del B (läsperiod 4): modul 6–10 */

COURSE.modules.push({
id:'m6', nr:6, del:'B', short:'Ordlistor och mängder', title:'Ordlistor och mängder',
read:'Zelle kap. 11.4–11.6',
lead:'En ordlista (dict) kopplar nycklar till värden, som ett register: artikelnummer till lagersaldo, ord till antal förekomster. En mängd (set) håller unika värden. Båda gör det snabbt att slå upp om något finns.',
tool:{type:'sandbox',file:'lager.py',code:py`lager = {"skruv": 1200, "mutter": 800, "bricka": 0}
lager["plugg"] = 450          # ny nyckel
lager["skruv"] -= 200         # ändra värde
for vara, antal in lager.items():
    status = "SLUT" if antal == 0 else antal
    print(f"{vara:<8} {status}")
print("mutter" in lager, lager.get("spik", 0))
print(sorted(lager, key=lager.get, reverse=True))`,
side:`<h3>Ett register i koden</h3><p>Nyckeln står före kolonet och värdet efter. <code>lager["plugg"] = 450</code> lägger till en ny post. <code>items()</code> ger par av nyckel och värde.</p><p><code>get("spik", 0)</code> ger 0 i stället för ett KeyError när nyckeln saknas.</p><p>Sista raden sorterar nycklarna efter värde, med <code>lager.get</code> som sorteringsfunktion.</p>`},
sections:[
{h:'Ordlistor: nyckel och värde',html:`<p>En ordlista skrivs <code>{nyckel: värde, ...}</code>. Man slår upp med <code>d[nyckel]</code>, som ger KeyError om nyckeln saknas, eller med <code>d.get(nyckel, standard)</code>. <code>nyckel in d</code> testar om nyckeln finns.</p><p>Nycklar måste vara <b>oföränderliga</b>: tal, strängar och tupler fungerar, listor gör det inte. Värden kan vara vad som helst, även listor och andra ordlistor.</p><p>En loop över en ordlista ger nycklarna. <code>d.values()</code> ger värdena och <code>d.items()</code> ger par. Ordningen är den ordning nycklarna lades till.</p>`,
code:py`kund = {"namn": "Ada", "ort": "Gävle", "ordrar": [10012, 10450]}
print(kund["ort"], len(kund["ordrar"]))
kund["telefon"] = "026-123 45"
del kund["ort"]
for nyckel in kund:
    print(nyckel, "→", kund[nyckel])`},
{h:'Räkna förekomster',html:`<p>Det vanligaste mönstret med ordlistor är att <b>räkna</b>: gå igenom data och öka en räknare per nyckel. <code>d[k] = d.get(k, 0) + 1</code> fungerar både första gången och senare.</p><p>Standardbiblioteket har också <code>collections.Counter</code>, som gör samma sak och dessutom kan ge de vanligaste med <code>most_common()</code>. Det är bra att kunna båda: det ena för att förstå, det andra för att skriva kort.</p>`,
code:py`from collections import Counter
text = "leveransen var snabb men leveransen var sen"
antal = {}
for ord in text.split():
    antal[ord] = antal.get(ord, 0) + 1
print(antal)
print(Counter(text.split()).most_common(2))`},
{h:'Mängder',html:`<p>En <b>mängd</b> innehåller unika värden utan bestämd ordning: <code>{1, 2, 3}</code> eller <code>set(lista)</code>. En tom mängd skrivs <code>set()</code>, eftersom <code>{}</code> är en tom ordlista.</p><p>Mängder har operationerna från matematiken: union <code>a | b</code>, snitt <code>a &amp; b</code> och differens <code>a - b</code>. Att testa <code>x in mängd</code> går lika snabbt oavsett storlek, medan <code>x in lista</code> måste gå igenom listan.</p>`,
code:py`jan = {"Ada", "Bo", "Cia", "Dan"}
feb = {"Bo", "Dan", "Eva"}
print("Båda månaderna:", jan & feb)
print("Nya i februari:", feb - jan)
print("Alla kunder:", len(jan | feb))`},
{h:'Välja datastruktur',html:`<p>Valet av datastruktur avgör ofta hur enkelt programmet blir. En tumregel:</p><ul><li><b>Lista</b> när ordningen spelar roll och du går igenom alla värden.</li><li><b>Ordlista</b> när du slår upp något via en nyckel eller grupperar och räknar.</li><li><b>Mängd</b> när du bara behöver veta om något finns, eller vill ta bort dubbletter.</li><li><b>Stack</b> (lista med append och pop) när det senaste ska hanteras först.</li></ul>`,
side:`<div class="tbl"><table><thead><tr><th>Struktur</th><th>Skrivs</th><th>Ordning</th><th>Dubbletter</th><th>Snabb uppslagning</th></tr></thead><tbody><tr><td>list</td><td><code>[1, 2]</code></td><td>Ja</td><td>Ja</td><td>Via index</td></tr><tr><td>dict</td><td><code>{"a": 1}</code></td><td>Insättning</td><td>Nycklar unika</td><td>Via nyckel</td></tr><tr><td>set</td><td><code>{1, 2}</code></td><td>Nej</td><td>Nej</td><td>x in s</td></tr><tr><td>str</td><td><code>"ab"</code></td><td>Ja</td><td>Ja</td><td>Via index</td></tr></tbody></table></div>`}
],
checks:[
{h:'Uppdatera',code:py`d = {"a": 1, "b": 2}
d["a"] = 5
d["c"] = d["a"] + d["b"]
print(len(d), d["c"])`,q:'Vad skrivs ut?',o:['3 7','2 7','3 3'],mono:1,a:0,w:'d["a"] skrivs över med 5 och en ny nyckel c läggs till med värdet 5 + 2.'},
{h:'Räkna',code:py`d = {}
for c in "banan":
    d[c] = d.get(c, 0) + 1
print(d)`,q:'Vad skrivs ut?',o:["{'b': 1, 'a': 2, 'n': 2}","{'b': 1, 'a': 1, 'n': 1}","{'a': 2, 'b': 1, 'n': 2}"],mono:1,a:0,w:'Varje bokstav räknas, och ordningen är den ordning nycklarna lades till.'},
{h:'Saknad nyckel',code:py`d = {"x": 1}
print(d.get("y", 0))
print(d["y"])`,q:'Vad händer?',o:['0 och sedan 0','0 och sedan KeyError','KeyError direkt'],a:1,w:'get ger standardvärdet, men d["y"] ger KeyError när nyckeln saknas.'},
{h:'Mängdoperationer',code:py`a = {1, 2, 3}
b = {2, 3, 4}
print(a & b, a - b)`,q:'Vad skrivs ut?',o:['{2, 3} {1}','{1, 2, 3, 4} {1}','{2, 3} {4}'],mono:1,a:0,w:'& är snitt, de som finns i båda. a - b är de som bara finns i a.'},
{h:'Unika tecken',code:py`print(len(set("mississippi")))`,q:'Vad skrivs ut?',o:['11','4','5'],a:1,w:'De unika tecknen är m, i, s och p.'}
],
exercises:[
{h:'Ordfrekvens',file:'ordfrekvens.py',stdin:'Leveransen var snabb men leveransen var sen',d:`<p>Skriv <code>ordfrekvens(text)</code> som returnerar en ordlista med antalet förekomster av varje ord. Orden ska räknas i gemener, och punkt och kommatecken ska tas bort.</p>`,
s:py`def ordfrekvens(text):
    """Returnerar {ord: antal} för orden i text, i gemener."""
    antal = {}
    return antal


print(ordfrekvens(input("Text: ")))`,
t:py`f = ns.get("ordfrekvens")
check(callable(f), "Funktionen ordfrekvens saknas.")
if callable(f):
    for t, svar in [("Leveransen var snabb men leveransen var sen", {"leveransen": 2, "var": 2, "snabb": 1, "men": 1, "sen": 1}), ("Bra, bra. BRA", {"bra": 3}), ("", {})]:
        v, o = anropa(f, t)
        check(v == svar, "ordfrekvens(" + repr(t) + ") ska bli " + str(svar) + ", fick " + str(v) + ".")`,
hint:'Rensa först: <code>text.lower().replace(".", "").replace(",", "")</code>. Loopa sedan över <code>split()</code> och använd <code>antal[ord] = antal.get(ord, 0) + 1</code>.',
sol:py`def ordfrekvens(text):
    """Returnerar {ord: antal} för orden i text, i gemener."""
    antal = {}
    ren = text.lower().replace(".", "").replace(",", "")
    for ord in ren.split():
        antal[ord] = antal.get(ord, 0) + 1
    return antal


print(ordfrekvens(input("Text: ")))`},
{h:'Vanligaste värdet',file:'vanligast.py',d:`<p>Skriv <code>vanligaste(d)</code> som tar en ordlista med tal som värden och returnerar den <b>nyckel</b> som har störst värde. Om ordlistan är tom ska funktionen returnera None. Använd inte <code>max</code> med key, utan skriv loopen själv.</p>`,
s:py`def vanligaste(d):
    """Nyckeln med störst värde, eller None om d är tom."""
    pass


print(vanligaste({"Gävle": 12, "Umeå": 30, "Malmö": 7}))`,
t:py`f = ns.get("vanligaste")
check(callable(f), "Funktionen vanligaste saknas.")
check("max(" not in src, "Skriv loopen själv i stället för att använda max.")
if callable(f):
    for d, svar in [({"Gävle": 12, "Umeå": 30, "Malmö": 7}, "Umeå"), ({"a": -5, "b": -2}, "b"), ({}, None), ({"x": 0}, "x"), ({1: 3, 2: 9, 3: 4}, 2)]:
        v, o = anropa(f, d)
        check(v == svar, "vanligaste(" + str(d) + ") ska bli " + repr(svar) + ", fick " + repr(v) + ".")`,
hint:'Börja med <code>bast = None</code>. Loopa över <code>d.items()</code> och byt <code>bast</code> om den är None eller om värdet är större än <code>d[bast]</code>.',
sol:py`def vanligaste(d):
    """Nyckeln med störst värde, eller None om d är tom."""
    bast = None
    for nyckel, varde in d.items():
        if bast is None or varde > d[bast]:
            bast = nyckel
    return bast


print(vanligaste({"Gävle": 12, "Umeå": 30, "Malmö": 7}))`},
{h:'Gruppera per ort',file:'gruppera.py',d:`<p>Du har en lista med par av kund och ort. Skriv <code>per_ort(kunder)</code> som returnerar en ordlista där varje ort pekar på en <b>sorterad</b> lista med kunderna där. Skriv sedan <code>orter_i_bada(a, b)</code> som returnerar en sorterad lista med orter som finns i båda kundlistorna.</p>`,
s:py`def per_ort(kunder):
    """{ort: sorterad lista med kunder} för par (kund, ort)."""
    pass

def orter_i_bada(a, b):
    """Sorterad lista med orter som finns i båda listorna."""
    pass


kunder = [("Ada", "Gävle"), ("Bo", "Umeå"), ("Cia", "Gävle")]
print(per_ort(kunder))`,
t:py`f = ns.get("per_ort"); g = ns.get("orter_i_bada")
check(callable(f) and callable(g), "Båda funktionerna per_ort och orter_i_bada behövs.")
if callable(f) and callable(g):
    k1 = [("Ada", "Gävle"), ("Bo", "Umeå"), ("Cia", "Gävle"), ("Aron", "Gävle")]
    k2 = [("Eva", "Malmö"), ("Fia", "Umeå")]
    v, o = anropa(f, k1)
    check(v == {"Gävle": ["Ada", "Aron", "Cia"], "Umeå": ["Bo"]}, "per_ort ska ge {'Gävle': ['Ada', 'Aron', 'Cia'], 'Umeå': ['Bo']}, fick " + str(v) + ".")
    v, o = anropa(f, [])
    check(v == {}, "per_ort([]) ska ge en tom ordlista.")
    v, o = anropa(g, k1, k2)
    check(v == ["Umeå"], "orter_i_bada ska ge ['Umeå'], fick " + str(v) + ".")
    v, o = anropa(g, k1, k1)
    check(v == ["Gävle", "Umeå"], "orter_i_bada(k1, k1) ska ge ['Gävle', 'Umeå'], fick " + str(v) + ".")`,
hint:'per_ort: <code>if ort not in d: d[ort] = []</code>, sedan <code>d[ort].append(kund)</code>, och sortera listorna sist. orter_i_bada: bygg två mängder av orterna och ta snittet med <code>&amp;</code>.',
sol:py`def per_ort(kunder):
    """{ort: sorterad lista med kunder} för par (kund, ort)."""
    d = {}
    for kund, ort in kunder:
        if ort not in d:
            d[ort] = []
        d[ort].append(kund)
    for ort in d:
        d[ort].sort()
    return d

def orter_i_bada(a, b):
    """Sorterad lista med orter som finns i båda listorna."""
    oa = {ort for kund, ort in a}
    ob = {ort for kund, ort in b}
    return sorted(oa & ob)


kunder = [("Ada", "Gävle"), ("Bo", "Umeå"), ("Cia", "Gävle")]
print(per_ort(kunder))`}
],
quiz:[
{q:'Varför kan en lista inte vara nyckel i en ordlista?',o:['Listor är muterbara','Listor är för stora','Det kan den'],a:0,w:'Nycklar måste vara oföränderliga så att de inte ändras efter att de lagts in. En tupel fungerar.'},
{q:'Vad ger en for-loop över en ordlista?',o:['Värdena','Nycklarna','Par av nyckel och värde'],a:1,w:'for k in d ger nycklarna. Använd d.items() för par och d.values() för värden.'},
{q:'Vad är {} i Python?',o:['En tom mängd','En tom ordlista','Ett syntaxfel'],a:1,w:'En tom mängd skrivs set().'},
{q:'Du ska kontrollera om 50 000 artikelnummer finns bland 1 miljon kända. Vad är bäst att lagra de kända i?',o:['En lista','En mängd','En sträng'],a:1,w:'x in mängd går lika snabbt oavsett storlek, medan x in lista går igenom listan varje gång.'},
{q:'Vad gör d.get(k, 0)?',o:['Lägger till k med värdet 0','Ger d[k] om k finns, annars 0','Tar bort k'],a:1,w:'get ändrar inte ordlistan.'}
]
});

COURSE.modules.push({
id:'m7', nr:7, del:'B', short:'Filer och dataanalys', title:'Filer, generatorer och dataanalys',
read:'Zelle kap. 5.9 och 11',
lead:'Riktiga data ligger i filer. Här finns tre filer att analysera: 5 000 ordrar, ett års temperaturer och 2 000 kundsynpunkter. Kör koden och titta på början av orderfilen.',
tool:{type:'sandbox',file:'titta.py',code:py`with open("ordrar.csv", encoding="utf-8") as fil:
    rubrik = fil.readline().strip().split(",")
    print(rubrik)
    for i, rad in enumerate(fil):
        if i == 5:
            break
        print(rad.strip())`,
side:`<h3>Kursens datafiler</h3><div class="tbl"><table><thead><tr><th>Fil</th><th>Innehåll</th></tr></thead><tbody><tr><td><code>ordrar.csv</code></td><td>5 000 ordrar 2025: order_id, datum, region, produkt, antal, styckpris</td></tr><tr><td><code>temperaturer.csv</code></td><td>365 dygn: datum, temperatur</td></tr><tr><td><code>synpunkter.txt</code></td><td>2 000 rader med kundsynpunkter</td></tr></tbody></table></div><p class="note" style="margin-top:8px">Filerna återställs före varje körning, så du kan inte förstöra dem. Byt filnamn i koden för att titta på de andra.</p>`},
sections:[
{h:'Läsa filer',html:`<p><code>open(filnamn)</code> öppnar en fil för läsning. Med <code>with</code> stängs filen automatiskt när blocket är klart, även om ett fel inträffar. Det är det rekommenderade sättet.</p><p>En for-loop över en fil ger en rad i taget, och varje rad slutar med en radbrytning som tas bort med <code>strip()</code>. En CSV-rad delas med <code>split(",")</code>, och delarna är strängar som måste omvandlas med <code>int</code> eller <code>float</code> innan man räknar.</p><p>Det finns också <code>read()</code> som läser hela filen till en sträng och <code>readlines()</code> som ger en lista med rader. Båda läser in allt i minnet på en gång.</p>`,
code:py`antal = 0
summa = 0
with open("temperaturer.csv") as fil:
    fil.readline()               # hoppa över rubriken
    for rad in fil:
        datum, temp = rad.strip().split(",")
        summa += float(temp)
        antal += 1
print(f"{antal} dygn, medel {summa / antal:.1f} grader")`},
{h:'Skriva filer',html:`<p><code>open(filnamn, "w")</code> öppnar för skrivning och <b>tömmer</b> filen först. <code>"a"</code> lägger till sist i stället. <code>write</code> skriver en sträng och lägger inte till någon radbrytning, så den får man skriva själv med <code>\\n</code>.</p><p>Att skriva resultat till fil är ofta sista steget i en analys: en rapport, en sammanställning eller data till ett annat program.</p>`,
code:py`with open("rapport.txt", "w", encoding="utf-8") as ut:
    ut.write("Region;Antal\n")
    ut.write("Gävle;812\n")
with open("rapport.txt", encoding="utf-8") as f:
    print(f.read())`},
{h:'Generatorer',html:`<p>En <b>generator</b> är en funktion som använder <code>yield</code> i stället för <code>return</code>. Varje gång ett värde efterfrågas körs funktionen fram till nästa yield, och sedan pausar den. Värdena räknas alltså ut ett i taget, när de behövs.</p><p>Det gör att man kan behandla filer som är större än minnet: generatorn läser och tolkar en rad i taget. Ett <b>generatoruttryck</b>, <code>(x * x for x in data)</code>, fungerar likadant. En generator kan bara gås igenom en gång.</p>`,
code:py`def ordrar(filnamn):
    """Ger en order i taget som (region, belopp)."""
    with open(filnamn) as fil:
        fil.readline()
        for rad in fil:
            d = rad.strip().split(",")
            yield d[2], int(d[4]) * float(d[5])

total = sum(belopp for region, belopp in ordrar("ordrar.csv"))
print(f"Total omsättning: {total:,.0f} kr")`},
{h:'Mönstret för dataanalys',html:`<p>Nästan varje analys följer samma fyra steg: <b>läs</b> raderna, <b>tolka</b> varje rad till rätt typer, <b>aggregera</b> med summor, räknare eller ordlistor, och <b>rapportera</b> resultatet formaterat.</p><p>För CSV-filer finns modulen <code>csv</code>, som klarar citattecken och kommatecken i fält. <code>statistics</code> ger medelvärde, median och standardavvikelse. För riktigt stora analyser används i arbetslivet bibliotek som pandas, men grunderna är desamma.</p>`,
code:py`import csv, statistics
with open("ordrar.csv", encoding="utf-8") as f:
    rader = list(csv.DictReader(f))
antal = [int(r["antal"]) for r in rader if r["produkt"] == "Konsol"]
print(len(antal), "ordrar på konsoler")
print("Medel", round(statistics.mean(antal), 1), "median", statistics.median(antal))`}
],
checks:[
{h:'Skriva och läsa',code:py`with open("test.txt", "w") as f:
    f.write("rad 1\n")
    f.write("rad 2\n")
with open("test.txt") as f:
    print(len(f.readlines()))`,q:'Vad skrivs ut?',o:['1','2','12'],a:1,w:'Två radbrytningar ger två rader.'},
{h:'Skrivläge',code:py`with open("x.txt", "w") as f:
    f.write("a")
with open("x.txt", "w") as f:
    f.write("b")
with open("x.txt") as f:
    print(f.read())`,q:'Vad skrivs ut?',o:['ab','b','a'],mono:1,a:1,w:'"w" tömmer filen varje gång den öppnas. "a" hade lagt till.'},
{h:'Generator',code:py`def nedrakning(n):
    while n > 0:
        yield n
        n -= 1
print(list(nedrakning(3)))`,q:'Vad skrivs ut?',o:['[3, 2, 1]','3','[3, 2, 1, 0]'],mono:1,a:0,w:'yield ger ett värde i taget tills loopen tar slut, och list samlar dem.'},
{h:'Förbrukad generator',code:py`g = (x * x for x in range(4))
print(sum(g), sum(g))`,q:'Vad skrivs ut?',o:['14 14','14 0','Ett fel'],mono:1,a:1,w:'En generator kan bara gås igenom en gång. Andra gången är den tom.'},
{h:'Tolka en rad',code:py`rad = "10001,2025-01-01,Gävle,Skruv M6,400,0.85\n"
d = rad.strip().split(",")
print(d[2], int(d[4]) * float(d[5]))`,q:'Vad skrivs ut?',o:['Gävle 340.0','Gävle 4000.85','2025-01-01 340.0'],mono:1,a:0,w:'Index 2 är regionen. Antal och styckpris omvandlas innan de multipliceras.'}
],
exercises:[
{h:'Antal ordrar per produkt',file:'per_produkt.py',d:`<p>Skriv <code>antal_per_produkt(filnamn)</code> som läser orderfilen och returnerar en ordlista med <b>antalet ordrar</b> (rader, inte styck) per produkt.</p>`,
s:py`def antal_per_produkt(filnamn):
    """{produkt: antal ordrar} från orderfilen."""
    resultat = {}
    return resultat


for produkt, n in antal_per_produkt("ordrar.csv").items():
    print(f"{produkt:<12}{n:>6}")`,
t:py`f = ns.get("antal_per_produkt")
check(callable(f), "Funktionen antal_per_produkt saknas.")
if callable(f):
    facit = {}
    with open("ordrar.csv", encoding="utf-8") as fil:
        fil.readline()
        for rad in fil:
            p = rad.strip().split(",")[3]
            facit[p] = facit.get(p, 0) + 1
    v, o = anropa(f, "ordrar.csv")
    check(v == facit, "Antalen stämmer inte. Hoppar du över rubrikraden? Facit för Konsol är " + str(facit.get("Konsol")) + ", du fick " + str((v or {}).get("Konsol")) + ".")
    check(sum((v or {}).values()) == 5000, "Totalt ska det bli 5000 ordrar, du fick " + str(sum((v or {}).values())) + ".")`,
hint:'Hoppa över rubriken med <code>fil.readline()</code>. För varje rad: <code>produkt = rad.strip().split(",")[3]</code> och räkna med <code>get</code>.',
sol:py`def antal_per_produkt(filnamn):
    """{produkt: antal ordrar} från orderfilen."""
    resultat = {}
    with open(filnamn, encoding="utf-8") as fil:
        fil.readline()
        for rad in fil:
            produkt = rad.strip().split(",")[3]
            resultat[produkt] = resultat.get(produkt, 0) + 1
    return resultat


for produkt, n in antal_per_produkt("ordrar.csv").items():
    print(f"{produkt:<12}{n:>6}")`},
{h:'Omsättning per region',file:'per_region.py',d:`<p>Skriv <code>omsattning_per_region(filnamn)</code> som returnerar en ordlista med omsättningen (antal × styckpris summerat) per region, avrundad till hela kronor med <code>round</code>. Skriv sedan ut regionerna sorterade med störst omsättning först.</p>`,
s:py`def omsattning_per_region(filnamn):
    """{region: omsättning i hela kronor}."""
    resultat = {}
    return resultat


oms = omsattning_per_region("ordrar.csv")
for region in sorted(oms, key=oms.get, reverse=True):
    print(f"{region:<10}{oms[region]:>12,} kr")`,
t:py`f = ns.get("omsattning_per_region")
check(callable(f), "Funktionen omsattning_per_region saknas.")
if callable(f):
    facit = {}
    with open("ordrar.csv", encoding="utf-8") as fil:
        fil.readline()
        for rad in fil:
            d = rad.strip().split(",")
            facit[d[2]] = facit.get(d[2], 0) + int(d[4]) * float(d[5])
    facit = {k: round(v) for k, v in facit.items()}
    v, o = anropa(f, "ordrar.csv")
    check(isinstance(v, dict) and set(v) == set(facit), "Ordlistan ska ha de sex regionerna som nycklar.")
    if isinstance(v, dict) and set(v) == set(facit):
        fel = [k for k in facit if abs(v[k] - facit[k]) > 1]
        check(not fel, "Fel omsättning för " + ", ".join(fel) + ". Gävle ska ha " + str(facit["Gävle"]) + " kr.")`,
hint:'Dela raden i <code>d</code> och lägg till <code>int(d[4]) * float(d[5])</code> på <code>resultat[d[2]]</code>. Avrunda först när allt är summerat.',
sol:py`def omsattning_per_region(filnamn):
    """{region: omsättning i hela kronor}."""
    resultat = {}
    with open(filnamn, encoding="utf-8") as fil:
        fil.readline()
        for rad in fil:
            d = rad.strip().split(",")
            resultat[d[2]] = resultat.get(d[2], 0) + int(d[4]) * float(d[5])
    return {region: round(belopp) for region, belopp in resultat.items()}


oms = omsattning_per_region("ordrar.csv")
for region in sorted(oms, key=oms.get, reverse=True):
    print(f"{region:<10}{oms[region]:>12,} kr")`},
{h:'Varma dagar med en generator',file:'varma.py',stdin:'20',d:`<p>Skriv generatorn <code>varma_dagar(filnamn, grans)</code> som läser temperaturfilen och med <code>yield</code> ger paret <code>(datum, temperatur)</code> för varje dygn där temperaturen är <b>högre</b> än gränsen. Temperaturen ska vara ett flyttal.</p><p>Programmet läser in gränsen och skriver ut antalet varma dagar och den första.</p>`,
s:py`def varma_dagar(filnamn, grans):
    """Ger (datum, temperatur) för dygn varmare än grans."""
    pass


grans = float(input("Gräns: "))
dagar = list(varma_dagar("temperaturer.csv", grans))
print(len(dagar), "dagar över", grans, "grader")
if dagar:
    print("Första:", dagar[0])`,
t:py`import inspect
f = ns.get("varma_dagar")
check(callable(f) and inspect.isgeneratorfunction(f), "varma_dagar ska vara en generator, alltså använda yield.")
if callable(f) and inspect.isgeneratorfunction(f):
    alla = []
    with open("temperaturer.csv") as fil:
        fil.readline()
        for rad in fil:
            d, t = rad.strip().split(",")
            alla.append((d, float(t)))
    for g in (20, 15.5, 30, -5):
        v, o = anropa(lambda: list(f("temperaturer.csv", g)))
        facit = [x for x in alla if x[1] > g]
        check(v == facit, "Med gränsen " + str(g) + " ska det bli " + str(len(facit)) + " dagar, du fick " + str(len(v)) + ".")`,
hint:'Öppna filen med <code>with</code>, hoppa över rubriken och dela varje rad. Om <code>float(temp) &gt; grans</code>: <code>yield datum, float(temp)</code>.',
sol:py`def varma_dagar(filnamn, grans):
    """Ger (datum, temperatur) för dygn varmare än grans."""
    with open(filnamn) as fil:
        fil.readline()
        for rad in fil:
            datum, temp = rad.strip().split(",")
            if float(temp) > grans:
                yield datum, float(temp)


grans = float(input("Gräns: "))
dagar = list(varma_dagar("temperaturer.csv", grans))
print(len(dagar), "dagar över", grans, "grader")
if dagar:
    print("Första:", dagar[0])`}
],
quiz:[
{q:'Varför öppnar man filer med with?',o:['Det går snabbare','Filen stängs automatiskt, även vid fel','Annars kan man inte läsa'],a:1,w:'with garanterar att filen stängs när blocket lämnas.'},
{q:'Vad händer om du öppnar en befintlig fil med "w"?',o:['Den töms','Texten läggs till sist','Ett fel'],a:0,w:'"w" skriver över. Använd "a" för att lägga till.'},
{q:'Vad är fördelen med en generator när man läser en stor fil?',o:['Den läser hela filen snabbare','Den behöver bara ha en rad i minnet åt gången','Den sorterar raderna'],a:1,w:'Värdena räknas ut ett i taget, så minnesbehovet är litet oavsett filstorlek.'},
{q:'Vilken typ har delarna efter rad.split(",")?',o:['Det beror på innehållet','Alltid str','int för siffror'],a:1,w:'split ger alltid strängar. Omvandla med int eller float innan du räknar.'},
{q:'Vilken är rätt ordning i en typisk dataanalys?',o:['Aggregera, läs, tolka, rapportera','Läs, tolka, aggregera, rapportera','Rapportera, läs, aggregera, tolka'],a:1,w:'Läs rader, gör om dem till rätt typer, summera eller räkna och presentera sist.'}
]
});

COURSE.modules.push({
id:'m8', nr:8, del:'B', short:'Klasser och metoder', title:'Klasser, objekt och metoder',
read:'Zelle kap. 10 och 12',
lead:'Med klasser skapar du egna typer som samlar data och de operationer som hör till: ett konto med saldo och insättning, en order med belopp. Kör koden och lägg till en metod för uttag.',
tool:{type:'sandbox',file:'konto.py',code:py`class Konto:
    """Ett enkelt bankkonto."""
    def __init__(self, agare, saldo=0):
        self.agare = agare
        self.saldo = saldo

    def satt_in(self, belopp):
        self.saldo += belopp

    def __str__(self):
        return f"{self.agare}: {self.saldo} kr"

ada = Konto("Ada")
bo = Konto("Bo", 1000)
ada.satt_in(500)
print(ada)
print(bo, type(bo))`,
side:`<h3>En klass är en ritning</h3><p><code>Konto</code> beskriver vad alla konton har och kan. <code>ada</code> och <code>bo</code> är två <b>instanser</b>, objekt med var sitt saldo.</p><p><code>__init__</code> körs när objektet skapas och sätter <b>attributen</b>. <code>self</code> är objektet som metoden anropas på: i <code>ada.satt_in(500)</code> är self ada.</p><p>Prova att lägga till metoden <code>ta_ut(self, belopp)</code> som bara drar pengar om saldot räcker.</p>`},
sections:[
{h:'Objekt du redan använt',html:`<p>Allt i Python är objekt. <code>"Gävle"</code> är ett objekt av klassen <code>str</code>, och <code>upper</code> är en <b>metod</b> i den klassen. <code>[1, 2]</code> är ett objekt av klassen <code>list</code> med metoderna <code>append</code> och <code>sort</code>.</p><p>Ett objekt har ett <b>tillstånd</b> (data) och ett <b>beteende</b> (metoder). Att skriva egna klasser betyder att definiera nya typer av objekt som passar ditt problem, till exempel Order, Kund eller Spelbräde.</p>`,
code:py`s = "gävle"
L = [3, 1, 2]
print(type(s), type(L))
print(s.upper(), s.count("ä"))
L.sort()
print(L)`},
{h:'Egen klass, attribut och __init__',html:`<p>En klass definieras med <code>class Namn:</code>, och klassnamn skrivs med stor bokstav. Metoden <code>__init__</code> körs automatiskt när man skapar ett objekt med <code>Namn(...)</code>, och där sätts attributen med <code>self.attribut = värde</code>.</p><p>Varje metod har <code>self</code> som första parameter. Det är objektet självt, och genom det når metoden objektets attribut. Python skickar self automatiskt, så anropet <code>k.satt_in(500)</code> motsvarar <code>Konto.satt_in(k, 500)</code>.</p>`,
code:py`class Order:
    def __init__(self, order_id, produkt, antal, styckpris):
        self.order_id = order_id
        self.produkt = produkt
        self.antal = antal
        self.styckpris = styckpris

    def belopp(self):
        return self.antal * self.styckpris

o = Order(10001, "Konsol", 4, 34.0)
print(o.produkt, o.belopp())`},
{h:'Specialmetoder: __str__ och __eq__',html:`<p>Metoder med dubbla understreck har särskild betydelse. <code>__str__</code> bestämmer vad <code>print(objekt)</code> och <code>str(objekt)</code> visar. <code>__eq__</code> bestämmer vad <code>==</code> betyder. Utan __eq__ är två objekt lika bara om de är samma objekt.</p><p>Med <code>__lt__</code> kan objekt jämföras med <code>&lt;</code> och därmed sorteras. Specialmetoderna gör egna klasser lika smidiga att använda som de inbyggda.</p>`,
code:py`class Punkt:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __str__(self):
        return f"({self.x}, {self.y})"
    def __eq__(self, annan):
        return self.x == annan.x and self.y == annan.y

print(Punkt(1, 2), Punkt(1, 2) == Punkt(1, 2))`},
{h:'Arv',html:`<p>En klass kan <b>ärva</b> från en annan: <code>class Sparkonto(Konto):</code>. Subklassen får alla attribut och metoder från basklassen och kan lägga till nya eller ersätta befintliga. Med <code>super().__init__(...)</code> anropar man basklassens __init__.</p><p>Arv passar när det finns ett tydligt "är ett"-förhållande: ett sparkonto är ett konto. Används det för mycket blir koden svår att följa, så börja enkelt.</p>`,
code:py`class Konto:
    def __init__(self, agare, saldo=0):
        self.agare, self.saldo = agare, saldo
    def satt_in(self, belopp):
        self.saldo += belopp

class Sparkonto(Konto):
    def __init__(self, agare, saldo=0, ranta=0.03):
        super().__init__(agare, saldo)
        self.ranta = ranta
    def ge_ranta(self):
        self.satt_in(self.saldo * self.ranta)

s = Sparkonto("Cia", 10000)
s.ge_ranta()
print(s.saldo)`}
],
checks:[
{h:'Skapa ett objekt',code:py`class Bil:
    def __init__(self, hjul, dorrar):
        self.hjul = hjul
        self.dorrar = dorrar
        self.farg = ""`,run:false,q:'Vilken rad skapar en bil med 4 hjul och 2 dörrar?',o:['Bil(min_bil, 4, 2)','min_bil = Bil(4, 2, "vit")','min_bil = Bil(4, 2)','min_bil = Bil(2, 4)'],mono:1,a:2,w:'self skickas automatiskt, så argumenten motsvarar hjul och dorrar i den ordningen.'},
{h:'Metoddefinition',q:'Vilken metod ändrar bilens färg?',o:['def lacka(c): farg = c','def lacka(self, c): farg = c','def lacka(c): self.c = c','def lacka(self, c): self.farg = c'],mono:1,a:3,w:'Metoden behöver self som första parameter och måste tilldela attributet via self.'},
{h:'Metodanrop',code:py`class Bil:
    def __init__(self, hjul, dorrar):
        self.hjul, self.dorrar, self.farg = hjul, dorrar, ""
    def lacka(self, c):
        self.farg = c
min_bil = Bil(4, 2)
min_bil.lacka("röd")
print(min_bil.farg)`,q:'Vad skrivs ut?',o:['röd','En tom rad','Ett fel'],a:0,w:'lacka anropas på min_bil, så self är min_bil och dess farg sätts till "röd".'},
{h:'__eq__',code:py`class Bil:
    def __init__(self, hjul, dorrar):
        self.hjul, self.dorrar, self.farg = hjul, dorrar, ""
    def lacka(self, c):
        self.farg = c
    def __eq__(self, annan):
        return (self.hjul == annan.hjul and self.farg == annan.farg
                and self.dorrar == annan.dorrar)
a = Bil(4, 2)
a.lacka("röd")
b = Bil(4, 2)
print(a == b)`,q:'Vad skrivs ut?',o:['True','False','Ett fel'],a:1,w:'Färgerna skiljer sig: "röd" och "". __eq__ jämför alla tre attributen.'},
{h:'Arv',code:py`class Djur:
    def __init__(self, alder):
        self.alder = alder
        self.namn = None
    def satt_namn(self, namn):
        self.namn = namn
class Hund(Djur):
    def tala(self):
        print("voff")
d = Hund(7)
d.satt_namn("Ruffles")
d.tala()
print(d.namn, d.alder)`,q:'Vad händer?',o:['Fel, Hund saknar __init__','Fel, Hund saknar satt_namn','voff och sedan Ruffles 7'],a:2,w:'Hund ärver __init__ och satt_namn från Djur och lägger till tala.'}
],
exercises:[
{h:'Rektangel',file:'rektangel.py',d:`<p>Skriv klassen <code>Rektangel</code> med attributen <code>bredd</code> och <code>hojd</code> och metoderna <code>area()</code>, <code>omkrets()</code> och <code>ar_kvadrat()</code>. <code>str(r)</code> ska ge till exempel <code>"Rektangel 3 x 4"</code>.</p>`,
s:py`class Rektangel:
    def __init__(self, bredd, hojd):
        pass


r = Rektangel(3, 4)
print(r, r.area(), r.omkrets(), r.ar_kvadrat())`,
t:py`K = ns.get("Rektangel")
check(isinstance(K, type), "Klassen Rektangel saknas.")
if isinstance(K, type):
    for b, h in [(3, 4), (5, 5), (2.5, 10)]:
        r, o = anropa(K, b, h)
        check(getattr(r, "bredd", None) == b and getattr(r, "hojd", None) == h, "Attributen bredd och hojd ska sättas i __init__.")
        check(r.area() == b * h, "area() för " + str(b) + " x " + str(h) + " ska bli " + str(b * h) + ".")
        check(r.omkrets() == 2 * (b + h), "omkrets() för " + str(b) + " x " + str(h) + " ska bli " + str(2 * (b + h)) + ".")
        check(r.ar_kvadrat() is (b == h), "ar_kvadrat() för " + str(b) + " x " + str(h) + " ska bli " + str(b == h) + ".")
        check(str(r) == "Rektangel " + str(b) + " x " + str(h), "str() ska ge 'Rektangel " + str(b) + " x " + str(h) + "', fick " + repr(str(r)) + ".")`,
hint:'Sätt <code>self.bredd = bredd</code> i __init__. Varje metod har self som parameter, till exempel <code>def area(self): return self.bredd * self.hojd</code>. __str__ returnerar en f-sträng.',
sol:py`class Rektangel:
    def __init__(self, bredd, hojd):
        self.bredd = bredd
        self.hojd = hojd

    def area(self):
        return self.bredd * self.hojd

    def omkrets(self):
        return 2 * (self.bredd + self.hojd)

    def ar_kvadrat(self):
        return self.bredd == self.hojd

    def __str__(self):
        return f"Rektangel {self.bredd} x {self.hojd}"


r = Rektangel(3, 4)
print(r, r.area(), r.omkrets(), r.ar_kvadrat())`},
{h:'En kö till kundtjänsten',file:'ko.py',d:`<p>En kö fungerar tvärtom mot en stack: först in, först ut. Skriv klassen <code>Ko</code> med metoderna:</p><ul><li><code>stall_i_ko(namn)</code> lägger till sist</li><li><code>nasta()</code> tar bort och returnerar den som stått längst, eller None om kön är tom</li><li><code>antal()</code> och <code>tom()</code></li></ul>`,
s:py`class Ko:
    def __init__(self):
        self.vantande = []


k = Ko()
k.stall_i_ko("Ada")
k.stall_i_ko("Bo")
print(k.nasta(), k.antal(), k.tom())`,
t:py`K = ns.get("Ko")
check(isinstance(K, type), "Klassen Ko saknas.")
if isinstance(K, type):
    k, o = anropa(K)
    check(k.tom() is True and k.antal() == 0, "En ny kö ska vara tom med antal 0.")
    check(k.nasta() is None, "nasta() på en tom kö ska ge None.")
    for n in ["Ada", "Bo", "Cia"]:
        k.stall_i_ko(n)
    check(k.antal() == 3 and k.tom() is False, "Efter tre köande ska antal() vara 3 och tom() False.")
    check([k.nasta(), k.nasta()] == ["Ada", "Bo"], "nasta() ska ge den som stått längst först: Ada och sedan Bo.")
    k2, o = anropa(K)
    k2.stall_i_ko("X")
    check(k.antal() == 1 and k2.antal() == 1, "Varje kö ska ha sin egen lista. Skapas listan i __init__?")`,
hint:'<code>append</code> lägger till sist och <code>pop(0)</code> tar bort först. <code>tom()</code> kan returnera <code>len(self.vantande) == 0</code>.',
sol:py`class Ko:
    def __init__(self):
        self.vantande = []

    def stall_i_ko(self, namn):
        self.vantande.append(namn)

    def nasta(self):
        if self.tom():
            return None
        return self.vantande.pop(0)

    def antal(self):
        return len(self.vantande)

    def tom(self):
        return len(self.vantande) == 0


k = Ko()
k.stall_i_ko("Ada")
k.stall_i_ko("Bo")
print(k.nasta(), k.antal(), k.tom())`},
{h:'Kundvagn',file:'kundvagn.py',d:`<p>Skriv två klasser. <code>Vara(namn, pris)</code> har attributen namn och pris. <code>Kundvagn</code> har metoderna:</p><ul><li><code>lagg_till(vara, antal=1)</code>; läggs samma vara till igen ökar antalet</li><li><code>summa()</code> ger totalbeloppet</li><li><code>antal_varor()</code> ger totalt antal styck</li></ul><p>Två Vara-objekt med samma namn räknas som samma vara, så använd namnet som nyckel.</p>`,
s:py`class Vara:
    def __init__(self, namn, pris):
        self.namn = namn
        self.pris = pris

class Kundvagn:
    def __init__(self):
        self.rader = {}       # namn -> [vara, antal]


vagn = Kundvagn()
vagn.lagg_till(Vara("Konsol", 34.0), 4)
vagn.lagg_till(Vara("Plugg", 1.10), 50)
print(vagn.summa(), vagn.antal_varor())`,
t:py`V = ns.get("Vara"); K = ns.get("Kundvagn")
check(isinstance(V, type) and isinstance(K, type), "Klasserna Vara och Kundvagn behövs.")
if isinstance(V, type) and isinstance(K, type):
    v, o = anropa(K)
    check(abs(v.summa()) < 1e-9 and v.antal_varor() == 0, "En tom kundvagn ska ha summan 0 och 0 varor.")
    v.lagg_till(V("Konsol", 34.0), 4)
    v.lagg_till(V("Plugg", 1.10), 50)
    check(abs(v.summa() - 191.0) < 1e-6, "Summan ska bli 191.0, fick " + str(v.summa()) + ".")
    v.lagg_till(V("Konsol", 34.0))
    check(v.antal_varor() == 55, "Efter ytterligare en konsol ska antal_varor() vara 55, fick " + str(v.antal_varor()) + ".")
    check(abs(v.summa() - 225.0) < 1e-6, "Summan ska då bli 225.0, fick " + str(v.summa()) + ".")`,
hint:'I lagg_till: om <code>vara.namn in self.rader</code> ökar du antalet, annars lägger du in <code>[vara, antal]</code>. summa: loopa över <code>self.rader.values()</code> och summera pris × antal.',
sol:py`class Vara:
    def __init__(self, namn, pris):
        self.namn = namn
        self.pris = pris

class Kundvagn:
    def __init__(self):
        self.rader = {}       # namn -> [vara, antal]

    def lagg_till(self, vara, antal=1):
        if vara.namn in self.rader:
            self.rader[vara.namn][1] += antal
        else:
            self.rader[vara.namn] = [vara, antal]

    def summa(self):
        return sum(vara.pris * antal for vara, antal in self.rader.values())

    def antal_varor(self):
        return sum(antal for vara, antal in self.rader.values())


vagn = Kundvagn()
vagn.lagg_till(Vara("Konsol", 34.0), 4)
vagn.lagg_till(Vara("Plugg", 1.10), 50)
print(vagn.summa(), vagn.antal_varor())`}
],
quiz:[
{q:'Vad är self i en metod?',o:['Klassen','Objektet som metoden anropas på','En global variabel'],a:1,w:'I k.satt_in(500) är self objektet k.'},
{q:'När körs __init__?',o:['När klassen definieras','När ett nytt objekt skapas','När objektet skrivs ut'],a:1,w:'Konto("Ada") skapar ett objekt och kör __init__ med agare = "Ada".'},
{q:'Vad är skillnaden mellan en klass och en instans?',o:['Ingen','Klassen är ritningen, instansen är ett objekt skapat från den','Instansen är ritningen'],a:1,w:'Många instanser kan skapas från samma klass, var och en med egna attributvärden.'},
{q:'Vad styr vad print(objekt) visar?',o:['__init__','__str__','__eq__'],a:1,w:'Utan __str__ visas något i stil med <__main__.Konto object at 0x...>.'},
{q:'Vad betyder class Sparkonto(Konto)?',o:['Sparkonto ärver från Konto','Konto ärver från Sparkonto','Sparkonto innehåller ett Konto'],a:0,w:'Subklassen står först och basklassen inom parentes.'}
]
});

COURSE.modules.push({
id:'m9', nr:9, del:'B', short:'Formler och algoritmer', title:'Formler, algoritmer och resursbehov',
read:'Zelle kap. 13 och 9',
lead:'Matematiska formler och algoritmer blir kod på samma sätt: steg för steg. Men två program som ger samma svar kan skilja sig miljontals gånger i hur mycket arbete de gör. Ändra talet och noggrannheten och jämför.',
tool:{type:'bisect'},
sections:[
{h:'Formler i kod',html:`<p>En formel översätts till ett uttryck. Tänk på prioritetsordningen: <code>**</code> binder hårdast och utvärderas från höger, så <code>2 ** 3 ** 2</code> är 512 och <code>-2 ** 2</code> är −4. Sätt hellre en parentes för mycket.</p><p>Modulen <code>math</code> har konstanter och funktioner: <code>pi</code>, <code>e</code>, <code>sqrt</code>, <code>exp</code>, <code>log</code>, <code>sin</code>. Lägg varje formel i en funktion med tydliga parameternamn, så blir den lätt att testa.</p><p>Exemplet visar annuitetsformeln för ett lån: månadsbetalningen B = L · r / (1 − (1 + r)<sup>−n</sup>), där r är månadsräntan och n antalet månader.</p>`,
code:py`import math

def annuitet(lan, arsranta, ar):
    r = arsranta / 12
    n = ar * 12
    return lan * r / (1 - (1 + r) ** -n)

print(round(annuitet(2_000_000, 0.04, 30)), "kr/mån")
print(math.pi * 3 ** 2, math.exp(1))`},
{h:'Approximation och bisektion',html:`<p>Många problem saknar exakt formel. <b>Approximation</b> prövar sig fram i små steg tills svaret är nära nog, <code>abs(gissning**3 - x) &lt; epsilon</code>. Det kräver många gissningar.</p><p><b>Bisektion</b> utnyttjar att man kan avgöra om gissningen är för hög eller för låg. Gissa i mitten av intervallet och behåll den halva där svaret måste ligga. Varje gissning halverar intervallet, så ett intervall av storlek N krymper till 1 efter ungefär log₂ N gissningar. En miljon blir 20 gissningar.</p><p>Flyttal är inte exakta: <code>0.1 + 0.2 == 0.3</code> är False. Jämför därför alltid med en tolerans.</p>`,
code:py`x = 27
epsilon = 0.01
lag, hog = 0.0, x
gissning = (hog + lag) / 2
antal = 0
while abs(gissning**3 - x) >= epsilon:
    if gissning**3 < x:
        lag = gissning
    else:
        hog = gissning
    gissning = (hog + lag) / 2
    antal += 1
print(antal, "gissningar:", gissning)`},
{h:'Sökning: linjär och binär',html:`<p><b>Linjär sökning</b> går igenom elementen ett i taget tills målet hittas. Den fungerar på alla listor och tar i värsta fall n steg.</p><p><b>Binärsökning</b> är bisektion på en <b>sorterad</b> lista: jämför med mitten och fortsätt i rätt halva. Den tar högst ungefär log₂ n steg. För en miljon element är det 20 jämförelser i stället för en miljon.</p>`,
code:py`import time
data = list(range(0, 2_000_000, 2))
mal = 1_999_998

t = time.perf_counter()
i = data.index(mal)                 # linjär
t1 = time.perf_counter() - t

lag, hog, steg = 0, len(data) - 1, 0
t = time.perf_counter()
while lag <= hog:                   # binär
    steg += 1
    mitt = (lag + hog) // 2
    if data[mitt] == mal: break
    elif data[mitt] < mal: lag = mitt + 1
    else: hog = mitt - 1
t2 = time.perf_counter() - t
print(f"Linjär {t1*1000:.1f} ms, binär {t2*1000:.3f} ms på {steg} steg")`},
{h:'Bedöma svårighet och resursbehov',html:`<p>Kursens värderingsmål är att kunna bedöma hur svår en uppgift är och vilka resurser den kräver. Ett enkelt verktyg är att fråga: <b>hur växer arbetet när indata växer?</b></p><ul><li><b>Konstant</b>: slå upp i en ordlista eller ett index.</li><li><b>Logaritmiskt</b>: binärsökning, bisektion.</li><li><b>Linjärt</b>: en loop över alla element, läsa en fil.</li><li><b>Kvadratiskt</b>: två nästlade loopar över samma data, till exempel att jämföra alla par.</li></ul><p>Med 10 000 ordrar är kvadratiskt 100 miljoner steg, vilket märks. Med en miljon är det ohållbart. Ofta räcker ett bättre val av datastruktur, som en mängd i stället för en lista, för att gå från kvadratiskt till linjärt.</p>`,
side:`<div class="tbl"><table><thead><tr><th>Växer som</th><th>n = 1 000</th><th>n = 1 000 000</th><th>Exempel</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1</td><td><code>d[nyckel]</code></td></tr><tr><td>log₂ n</td><td>10</td><td>20</td><td>Binärsökning</td></tr><tr><td>n</td><td>1 000</td><td>1 000 000</td><td>En loop</td></tr><tr><td>n · log₂ n</td><td>10 000</td><td>20 000 000</td><td><code>sorted()</code></td></tr><tr><td>n²</td><td>1 000 000</td><td>10<sup>12</sup></td><td>Alla par</td></tr></tbody></table></div>`}
],
checks:[
{h:'Flyttal',code:py`print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 10) == 0.3)`,q:'Vad skrivs ut?',o:['True True','False True','False False'],mono:1,a:1,w:'0.1 och 0.2 kan inte lagras exakt binärt, så summan blir 0.30000000000000004. Avrundat stämmer den.'},
{h:'Prioritet',code:py`print(2 ** 3 ** 2, -2 ** 2)`,q:'Vad skrivs ut?',o:['64 4','512 -4','512 4'],mono:1,a:1,w:'** utvärderas från höger: 3 ** 2 = 9 och 2 ** 9 = 512. Potens binder hårdare än minustecknet.'},
{h:'Bisektionens steg',q:'Ungefär hur många gissningar behöver bisektion för att hitta ett heltal mellan 1 och 1 000 000?',o:['Cirka 20','Cirka 1 000','Cirka 500 000'],a:0,w:'Varje gissning halverar intervallet, och 2²⁰ är ungefär en miljon.'},
{h:'Nästlade loopar',code:py`n = 100
steg = 0
for i in range(n):
    for j in range(n):
        steg += 1
print(steg)`,q:'Vad skrivs ut, och hur växer det om n fördubblas?',o:['200, fördubblas','10000, fyrdubblas','10000, fördubblas'],a:1,w:'Två nästlade loopar ger n · n steg. Dubbla n ger fyra gånger så många steg.'},
{h:'Tolerans',code:py`g = 3.0001
print(g ** 3 == 27, abs(g ** 3 - 27) < 0.01)`,q:'Vad skrivs ut?',o:['False True','True True','False False'],mono:1,a:0,w:'g ** 3 är ungefär 27.0027, inte exakt 27, men inom toleransen.'}
],
exercises:[
{h:'Annuitetslån',file:'annuitet.py',stdin:'2000000\n4\n30',d:`<p>Skriv <code>manadsbetalning(lan, arsranta_procent, ar)</code> som returnerar månadsbetalningen för ett annuitetslån med formeln B = L · r / (1 − (1 + r)<sup>−n</sup>), där r = årsränta / 12 och n = år · 12. Räntan ges i procent.</p><p>Om räntan är 0 ska funktionen returnera lånet delat med antalet månader, eftersom formeln annars delar med noll.</p>`,
s:py`def manadsbetalning(lan, arsranta_procent, ar):
    """Månadsbetalning för ett annuitetslån."""
    pass


lan = float(input("Lån: "))
ranta = float(input("Ränta i procent: "))
ar = int(input("Antal år: "))
print(f"{manadsbetalning(lan, ranta, ar):,.0f} kr per månad")`,
t:py`f = ns.get("manadsbetalning")
check(callable(f), "Funktionen manadsbetalning saknas.")
if callable(f):
    def facit(L, p, a):
        r = p / 100 / 12
        n = a * 12
        return L / n if r == 0 else L * r / (1 - (1 + r) ** -n)
    for args in [(2000000, 4, 30), (100000, 12, 1), (500000, 2.5, 10), (120000, 0, 10)]:
        v, o = anropa(f, *args)
        svar = facit(*args)
        check(v is not None and abs(v - svar) < 0.01, "manadsbetalning" + str(args) + " ska bli " + str(round(svar, 2)) + ", fick " + str(v) + ".")`,
hint:'Räkna <code>r = arsranta_procent / 100 / 12</code> och <code>n = ar * 12</code>. Om <code>r == 0</code>: returnera <code>lan / n</code>.',
sol:py`def manadsbetalning(lan, arsranta_procent, ar):
    """Månadsbetalning för ett annuitetslån."""
    r = arsranta_procent / 100 / 12
    n = ar * 12
    if r == 0:
        return lan / n
    return lan * r / (1 - (1 + r) ** -n)


lan = float(input("Lån: "))
ranta = float(input("Ränta i procent: "))
ar = int(input("Antal år: "))
print(f"{manadsbetalning(lan, ranta, ar):,.0f} kr per månad")`},
{h:'Kubikrot med bisektion',file:'kubikrot.py',d:`<p>Skriv <code>kubikrot(x, epsilon=0.01)</code> som med bisektion returnerar en gissning g där <code>abs(g**3 - x) &lt; epsilon</code>. Funktionen ska fungera för alla positiva x, även tal mellan 0 och 1, där kubikroten är <b>större</b> än x.</p>`,
s:py`def kubikrot(x, epsilon=0.01):
    """Kubikroten ur x > 0 med bisektion."""
    lag = 0.0
    hog = x
    gissning = (hog + lag) / 2
    # Halvera intervallet tills gissningen är nära nog
    return gissning


print(kubikrot(27), kubikrot(0.5))`,
t:py`f = ns.get("kubikrot")
check(callable(f), "Funktionen kubikrot saknas.")
check("**(1/3)" not in src.replace(" ", "") and "cbrt" not in src, "Använd bisektion, inte ** (1/3).")
if callable(f):
    for x in (27, 1000, 54321, 2, 0.5, 0.001):
        v, o = anropa(f, x)
        check(v is not None and abs(v ** 3 - x) < 0.01, "kubikrot(" + str(x) + ") gav " + str(v) + ", som i kubik inte ligger inom 0.01 från " + str(x) + ".")`,
hint:'För x &lt; 1 ligger roten mellan x och 1, så sätt <code>hog = max(1.0, x)</code>. Loopa sedan med <code>while abs(gissning**3 - x) &gt;= epsilon:</code> och flytta lag eller hog till gissningen.',
sol:py`def kubikrot(x, epsilon=0.01):
    """Kubikroten ur x > 0 med bisektion."""
    lag = 0.0
    hog = max(1.0, x)
    gissning = (hog + lag) / 2
    while abs(gissning**3 - x) >= epsilon:
        if gissning**3 < x:
            lag = gissning
        else:
            hog = gissning
        gissning = (hog + lag) / 2
    return gissning


print(kubikrot(27), kubikrot(0.5))`},
{h:'Binärsökning',file:'binarsok.py',d:`<p>Skriv <code>binarsok(lista, mal)</code> som söker efter <code>mal</code> i en <b>sorterad</b> lista och returnerar dess index, eller −1 om det inte finns. Använd inte <code>in</code>, <code>index</code> eller en loop över hela listan.</p>`,
s:py`def binarsok(lista, mal):
    """Index för mal i den sorterade listan, eller -1."""
    lag = 0
    hog = len(lista) - 1
    return -1


print(binarsok([2, 5, 8, 12, 16, 23, 38], 23))`,
t:py`f = ns.get("binarsok")
check(callable(f), "Funktionen binarsok saknas.")
check(".index(" not in src and " in lista" not in src, "Använd inte in eller index, gör sökningen själv.")
if callable(f):
    L = [2, 5, 8, 12, 16, 23, 38]
    fel = []
    for m in L + [1, 3, 40, 13]:
        v, o = anropa(f, L, m)
        if v != (L.index(m) if m in L else -1):
            fel.append(m)
    check(not fel, "Fel resultat när man söker efter " + ", ".join(str(x) for x in fel) + ".")
    v, o = anropa(f, [], 5)
    check(v == -1, "En tom lista ska ge -1.")
    stor = list(range(0, 3000000, 3))
    v, o = anropa(f, stor, 2999997)
    check(v == len(stor) - 1, "Sökningen i en lista med en miljon tal ska hitta sista elementet.")`,
hint:'<code>while lag &lt;= hog:</code> räkna <code>mitt = (lag + hog) // 2</code>. Om <code>lista[mitt] == mal</code> returnerar du mitt. Är det mindre flyttar du <code>lag = mitt + 1</code>, annars <code>hog = mitt - 1</code>.',
sol:py`def binarsok(lista, mal):
    """Index för mal i den sorterade listan, eller -1."""
    lag = 0
    hog = len(lista) - 1
    while lag <= hog:
        mitt = (lag + hog) // 2
        if lista[mitt] == mal:
            return mitt
        elif lista[mitt] < mal:
            lag = mitt + 1
        else:
            hog = mitt - 1
    return -1


print(binarsok([2, 5, 8, 12, 16, 23, 38], 23))`}
],
quiz:[
{q:'Varför jämför man med abs(a - b) < epsilon i stället för a == b för flyttal?',o:['Flyttal är inte exakta','== fungerar inte på flyttal','Det går snabbare'],a:0,w:'Avrundningsfel gör att exakt likhet sällan inträffar.'},
{q:'Vad krävs för att binärsökning ska fungera?',o:['Att listan är sorterad','Att listan har jämnt antal element','Att elementen är heltal'],a:0,w:'Bara i en sorterad lista vet man vilken halva målet ligger i.'},
{q:'Ett program jämför alla par av 10 000 kunder. Ungefär hur många jämförelser blir det?',o:['10 000','20 000','50 miljoner'],a:2,w:'Antalet par är n(n − 1)/2, ungefär 50 miljoner. Kvadratisk tillväxt.'},
{q:'Du ska avgöra om ordernummer är dubbletter i en fil med en miljon rader. Vilket är rimligast?',o:['Jämför varje rad med alla andra','Lägg numren i en mängd och kontrollera med in','Sortera filen för hand'],a:1,w:'Med en mängd blir det linjärt: en uppslagning per rad.'},
{q:'Hur många gånger fler gissningar behöver approximation med steget epsilon² om epsilon blir tio gånger mindre?',o:['Tio gånger fler','Hundra gånger fler','Lika många'],a:1,w:'Steget blir hundra gånger mindre. Bisektion behöver bara några få gissningar till.'}
]
});

COURSE.modules.push({
id:'m10', nr:10, del:'B', short:'Interaktiva program', title:'Interaktiva program och god praxis',
read:'Zelle kap. 9 och 7.4',
lead:'Ett interaktivt program för en dialog med användaren: visar en meny, läser val och reagerar, även på felaktig inmatning. Kör programmet med indata i rutan och ändra sedan indata.',
tool:{type:'sandbox',file:'inkopslista.py',stdin:'1\nmjölk\n1\nbröd\n5\n2\n3',code:py`def visa_meny():
    print("1. Lägg till  2. Visa  3. Avsluta")

def main():
    lista = []
    while True:
        visa_meny()
        val = input("Val: ").strip()
        if val == "1":
            lista.append(input("Vara: "))
        elif val == "2":
            for i, vara in enumerate(lista, 1):
                print(f"  {i}. {vara}")
        elif val == "3":
            print("Hej då!")
            break
        else:
            print("Ogiltigt val, försök igen.")

if __name__ == "__main__":
    main()`,
side:`<h3>Strukturen i ett menyprogram</h3><p>En <code>while True</code>-loop visar menyn, läser ett val och hanterar det tills användaren väljer att avsluta med <code>break</code>. Varje val kan vara en egen funktion när programmet växer.</p><p>Indata matas in från rutan, en rad per input(). Valet 5 är ogiltigt och visar hur programmet ska tåla fel. Prova att ta bort sista raden 3 i indata. Vad händer då?</p>`},
sections:[
{h:'Textbaserade gränssnitt',html:`<p>Ett textbaserat gränssnitt består av utskrifter, frågor och en loop. Tre principer gör det användbart:</p><ul><li>Säg tydligt vad användaren kan göra, till exempel med en numrerad meny.</li><li>Validera all inmatning. Användare skriver fel, och programmet ska be om ett nytt försök i stället för att krascha.</li><li>Ge återkoppling efter varje handling, och ett tydligt sätt att avsluta.</li></ul><p>Lägg huvudprogrammet i en funktion <code>main()</code> och anropa den under <code>if __name__ == "__main__":</code>. Då kan andra program importera dina funktioner utan att menyn startar.</p>`,
side:`<pre class="cd">${'$'} python3 inkopslista.py
1. Lägg till  2. Visa  3. Avsluta
Val: 1
Vara: mjölk
1. Lägg till  2. Visa  3. Avsluta
Val: 2
  1. mjölk
1. Lägg till  2. Visa  3. Avsluta
Val: 3
Hej då!</pre>`},
{h:'Felhantering med try och except',html:`<p>När något går fel under körningen kastas ett <b>undantag</b> (exception), till exempel <code>ValueError</code> när <code>int("tjugo")</code> inte går att omvandla. Med <code>try</code> och <code>except</code> fångar man undantaget och hanterar det.</p><p>Fånga specifika undantag, inte alla. En naken <code>except:</code> döljer även buggar i din egen kod. Med <code>raise</code> kan du själv kasta ett undantag när en funktion får ogiltiga värden.</p>`,
code:py`def las_alder(text):
    alder = int(text)            # kan ge ValueError
    if alder < 0:
        raise ValueError("Åldern kan inte vara negativ")
    return alder

for svar in ["42", "tjugo", "-3"]:
    try:
        print("Ålder:", las_alder(svar))
    except ValueError as fel:
        print("Fel:", fel)`},
{h:'Testa och felsöka',html:`<p>Ett program är inte klart för att det kör. <b>Testa</b> det med vanliga fall, gränsfall (0, tom lista, tom sträng) och felaktiga värden. Svarta lådan-tester utgår från specifikationen, glasade lådan-tester ser till att varje väg genom koden körs.</p><p><code>assert villkor, "meddelande"</code> kontrollerar att något är sant och avbryter annars. Det är ett enkelt sätt att skriva tester och att dokumentera antaganden. Vid felsökning: läs felmeddelandet nerifrån, skriv ut mellanvärden och halvera koden tills felet är hittat.</p>`,
code:py`def ar_jamnt(n):
    """True om n är jämnt."""
    return n % 2 == 0

assert ar_jamnt(4)
assert not ar_jamnt(-3)
assert ar_jamnt(0), "0 är jämnt"
print("Alla tester gick igenom")`},
{h:'God praxis och standardbiblioteket',html:`<p>Läsbar kod är en del av lärandemålen. Följ stilguiden PEP 8: fyra mellanslag, <code>snake_case</code> för variabler och funktioner, <code>VersalStart</code> för klasser, VERSALER för konstanter. Ge varje funktion en docstring och håll den kort, med en uppgift.</p><p>Använd standardbiblioteket i stället för att uppfinna hjulet: <code>random</code> för slump, <code>datetime</code> för datum, <code>statistics</code> för medel och median, <code>collections</code> för Counter, <code>csv</code> för filer och <code>time</code> för tidmätning.</p>`,
code:py`import random
from datetime import date, timedelta
from statistics import mean

random.seed(457)
kast = [random.randint(1, 6) for _ in range(1000)]
print("Medel av 1000 tärningskast:", mean(kast))
leverans = date(2027, 1, 11) + timedelta(days=14)
print("Leveransdag:", leverans.isoformat(), leverans.strftime("%A"))`}
],
checks:[
{h:'Undantag 1',code:py`try:
    n = int(input("Hur gammal är du? "))
    procent = round(n * 100 / 80, 1)
    print("Du har levt", procent, "% av ditt liv!")
except ValueError:
    print("Hoppsan, du måste skriva ett tal.")
except ZeroDivisionError:
    print("Division med noll.")`,stdin:'tjugo',q:'Användaren skriver tjugo. Vad skrivs ut?',o:['Du har levt 25.0 % av ditt liv!','Hoppsan, du måste skriva ett tal.','Division med noll.'],a:1,w:'int("tjugo") kastar ValueError, som fångas av första except.'},
{h:'Undantag 2',code:py`try:
    n = int(input("Hur gammal är du? "))
    procent = round(n * 100 / 80, 1)
    print("Du har levt", procent, "% av ditt liv!")
except ValueError:
    print("Hoppsan, du måste skriva ett tal.")
except ZeroDivisionError:
    print("Division med noll.")`,stdin:'0',q:'Användaren skriver 0. Vad skrivs ut?',o:['Du har levt 0.0 % av ditt liv!','Division med noll.'],a:0,w:'Det är 0 * 100 som delas med 80, inte tvärtom. Ingen division med noll.'},
{h:'Läs felmeddelandet',code:py`L = 3
for i in range(len(L)):
    print(i)`,q:'Koden ger TypeError: object of type int has no len(). Vad är problemet?',o:['Man får inte döpa ett heltal till L','range får inte innehålla ett uttryck','len kan inte anropas på ett heltal'],a:2,w:'L är ett heltal, och len fungerar bara på samlingar som listor och strängar.'},
{h:'Glasade lådan',code:py`def ar_jamnt(n):
    if n > 0 and n % 2 == 0:
        return True
    elif n < 0 and n % 2 == 0:
        return True
    else:
        return False`,run:false,q:'Testerna n = 4, n = −4 och n = 5 täcker alla vägar. Vilket värde ger ändå fel svar?',o:['Ett mycket stort positivt tal','Ett mycket litet negativt tal','n = 0'],a:2,w:'0 är jämnt men går till else. Att alla vägar körs betyder inte att alla fall är rätt, gränsfall måste testas.'},
{h:'assert',code:py`def rot(x):
    assert x >= 0, "x får inte vara negativt"
    return x ** 0.5
print(rot(9))
print(rot(-4))`,q:'Vad händer?',o:['3.0 och sedan ett komplext tal','3.0 och sedan AssertionError: x får inte vara negativt','AssertionError direkt'],a:1,w:'Första anropet går bra. I andra är villkoret falskt och assert avbryter med meddelandet.'}
],
exercises:[
{h:'Läs ett heltal säkert',file:'las_heltal.py',stdin:'tjugo\n\n42',d:`<p>Skriv <code>las_heltal(fraga)</code> som frågar med <code>input(fraga)</code> tills användaren skriver ett giltigt heltal, och då returnerar det. Vid ogiltig inmatning ska funktionen skriva ut <code>Ogiltigt, skriv ett heltal.</code> och fråga igen.</p>`,
s:py`def las_heltal(fraga):
    """Frågar tills svaret är ett heltal och returnerar det."""
    pass


alder = las_heltal("Ålder: ")
print("Om tio år är du", alder + 10)`,
t:py`f = ns.get("las_heltal")
check(callable(f), "Funktionen las_heltal saknas.")
check("try" in src and "except" in src, "Använd try och except.")
if callable(f):
    v, o = anropa(f, "Tal: ", indata=["tjugo", "", "42"])
    check(v == 42, "Med indata tjugo, tom rad och 42 ska funktionen returnera 42, fick " + repr(v) + ".")
    check(o.count("Ogiltigt, skriv ett heltal.") == 2, "Felmeddelandet ska skrivas ut två gånger, en per ogiltigt svar.")
    v, o = anropa(f, "Tal: ", indata=["-7"])
    check(v == -7, "Negativa heltal är giltiga, -7 ska returneras.")`,
hint:'<code>while True:</code> med <code>try: return int(input(fraga))</code> och <code>except ValueError: print("Ogiltigt, skriv ett heltal.")</code>.',
sol:py`def las_heltal(fraga):
    """Frågar tills svaret är ett heltal och returnerar det."""
    while True:
        try:
            return int(input(fraga))
        except ValueError:
            print("Ogiltigt, skriv ett heltal.")


alder = las_heltal("Ålder: ")
print("Om tio år är du", alder + 10)`},
{h:'Gissa talet',file:'gissa.py',stdin:'50\n25\n37',d:`<p>Skriv ett interaktivt spel. Programmet har ett hemligt tal i <code>HEMLIGT</code>. Det läser gissningar med <code>input("Gissning: ")</code> och svarar <code>För lågt</code> eller <code>För högt</code> tills gissningen är rätt, och skriver då <code>Rätt på N försök!</code>.</p><p>Testet byter ut det hemliga talet och provar olika gissningar.</p>`,
s:py`HEMLIGT = 37

def spela(hemligt):
    """Låter användaren gissa tills hen träffar rätt."""
    forsok = 0


spela(HEMLIGT)`,
t:py`f = ns.get("spela")
check(callable(f), "Funktionen spela saknas.")
if callable(f):
    for hem, gis in [(37, ["50", "25", "37"]), (1, ["1"]), (80, ["10", "90", "80"])]:
        v, o = anropa(f, hem, indata=gis)
        rader = [r.split(":")[-1].strip() for r in o.strip().splitlines()]
        text = " ".join(rader)
        forvantat = []
        for g in gis[:-1]:
            forvantat.append("För lågt" if int(g) < hem else "För högt")
        ok = all(x in text for x in forvantat) and ("Rätt på " + str(len(gis)) + " försök!") in o
        check(ok, "Med hemligt tal " + str(hem) + " och gissningarna " + ", ".join(gis) + " ska det stå " + ", ".join(forvantat + ["Rätt på " + str(len(gis)) + " försök!"]) + ".")`,
hint:'<code>while True:</code> läs <code>g = int(input("Gissning: "))</code>, öka <code>forsok</code> och jämför med hemligt. Vid rätt: skriv ut och <code>break</code>.',
sol:py`HEMLIGT = 37

def spela(hemligt):
    """Låter användaren gissa tills hen träffar rätt."""
    forsok = 0
    while True:
        g = int(input("Gissning: "))
        forsok += 1
        if g < hemligt:
            print("För lågt")
        elif g > hemligt:
            print("För högt")
        else:
            print(f"Rätt på {forsok} försök!")
            break


spela(HEMLIGT)`},
{h:'Tärningssimulering',file:'tarning.py',d:`<p>Skriv <code>simulera(antal_kast, frö)</code> som först anropar <code>random.seed(frö)</code> och sedan kastar två tärningar <code>antal_kast</code> gånger, med två anrop till <code>random.randint(1, 6)</code> per kast. Funktionen ska returnera en ordlista med hur många gånger varje summa 2–12 inträffade. Alla summor ska finnas med, även de som fått 0.</p><p>Skriv sedan ut fördelningen som ett enkelt stapeldiagram med tecknet #.</p>`,
s:py`import random

def simulera(antal_kast, fro):
    """{summa: antal} för antal_kast kast med två tärningar."""
    random.seed(fro)
    resultat = {s: 0 for s in range(2, 13)}
    return resultat


fordelning = simulera(3600, 457)
for summa, n in fordelning.items():
    print(f"{summa:>2} {'#' * (n // 20)}")`,
t:py`import random
f = ns.get("simulera")
check(callable(f), "Funktionen simulera saknas.")
if callable(f):
    def facit(k, s):
        random.seed(s)
        r = {x: 0 for x in range(2, 13)}
        for _ in range(k):
            r[random.randint(1, 6) + random.randint(1, 6)] += 1
        return r
    for k, s in [(3600, 457), (10, 1), (0, 5)]:
        v, o = anropa(f, k, s)
        check(v == facit(k, s), "simulera(" + str(k) + ", " + str(s) + ") stämmer inte. Kör du seed först och två randint per kast?")`,
hint:'<code>for _ in range(antal_kast):</code> och <code>resultat[random.randint(1, 6) + random.randint(1, 6)] += 1</code>.',
sol:py`import random

def simulera(antal_kast, fro):
    """{summa: antal} för antal_kast kast med två tärningar."""
    random.seed(fro)
    resultat = {s: 0 for s in range(2, 13)}
    for _ in range(antal_kast):
        resultat[random.randint(1, 6) + random.randint(1, 6)] += 1
    return resultat


fordelning = simulera(3600, 457)
for summa, n in fordelning.items():
    print(f"{summa:>2} {'#' * (n // 20)}")`,sn:'summan 7 bör bli vanligast, ungefär 1/6 av kasten'}
],
quiz:[
{q:'Varför ska man fånga specifika undantag, som except ValueError, i stället för bara except?',o:['Det går snabbare','En naken except döljer även oväntade fel och buggar','Python kräver det'],a:1,w:'Fånga bara de fel du vet hur du ska hantera.'},
{q:'Vad gör if __name__ == "__main__": main()?',o:['Kör main bara när filen startas direkt, inte när den importeras','Gör main till en global funktion','Startar programmet två gånger'],a:0,w:'När filen importeras är __name__ modulens namn, så main körs inte.'},
{q:'Vilket är ett gränsfall som bör testas för en funktion som räknar medelvärdet av en lista?',o:['En lista med tio tal','En tom lista','En lista med jämna tal'],a:1,w:'Tom lista ger division med noll om man inte hanterar den.'},
{q:'Enligt PEP 8, hur bör en funktion som räknar ut moms heta?',o:['RaknaMoms','rakna_moms','RAKNA_MOMS'],a:1,w:'snake_case för funktioner och variabler, VersalStart för klasser, VERSALER för konstanter.'},
{q:'Vad gör random.seed(457)?',o:['Ger ett slumptal mellan 0 och 457','Gör att samma följd av slumptal kommer varje gång','Stänger av slumpen'],a:1,w:'Med samma frö blir slumptalen reproducerbara, vilket gör simuleringar testbara.'}
]
});
