/* Laborationer: motsvarar kursens obligatoriska programmeringsuppgifter */

COURSE.labs.push({
id:'lab1', nr:1, after:5, short:'Lab 1: Tre i rad', title:'Laboration 1: Tre i rad',
file:'tre_i_rad.py',
lead:'Bygg ett komplett spel för två spelare med ett textbaserat gränssnitt. Labben samlar del A: variabler, villkor, loopar, funktioner, strängar och en tvådimensionell lista.',
intro:`<p>Brädet är en lista med tre rader, där varje ruta är <code>" "</code>, <code>"X"</code> eller <code>"O"</code>. Skriv funktionerna i tur och ordning. Varje funktion ska ha en docstring.</p>`,
steps:[
'<code>nytt_brade()</code> returnerar ett tomt bräde: tre <b>separata</b> rader med tre <code>" "</code> var.',
'<code>rita(brade)</code> <b>returnerar</b> brädet som en sträng: rutorna åtskilda med <code>|</code> och raderna med <code>-+-+-</code> emellan, till exempel <code>"X|O| \\n-+-+-\\n |X| \\n-+-+-\\n | |O"</code>.',
'<code>placera(brade, rad, kol, tecken)</code> sätter tecknet och returnerar True om rad och kolumn ligger i 0–2 och rutan är tom. Annars ändras inget och funktionen returnerar False.',
'<code>vinnare(brade)</code> returnerar <code>"X"</code> eller <code>"O"</code> om någon har tre i rad vågrätt, lodrätt eller diagonalt, annars None. <code>fullt(brade)</code> returnerar True om inga tomma rutor finns.',
'<code>spela()</code> låter X och O turas om, med X först. Draget läses som <code>rad kol</code> med 1–3, till exempel <code>2 3</code>. Ogiltig inmatning eller upptagen ruta ger <code>Ogiltigt drag.</code> och en ny fråga. Brädet ritas efter varje drag, och spelet avslutas med <code>X vann!</code>, <code>O vann!</code> eller <code>Oavgjort!</code>.'],
hint:'Bygg och testa en funktion i taget. I spela() kan du använda <code>try</code> runt <code>rad, kol = input(...).split()</code> och <code>int()</code>, eller kontrollera med <code>isdigit()</code>.',
stdin:'1 1\n2 1\n1 2\n2 2\n1 3',
s:py`def nytt_brade():
    """Returnerar ett tomt 3 x 3-bräde."""
    pass


def rita(brade):
    """Returnerar brädet som en sträng."""
    pass


def placera(brade, rad, kol, tecken):
    """Placerar tecken om rutan finns och är tom. Returnerar True/False."""
    pass


def vinnare(brade):
    """Returnerar "X", "O" eller None."""
    pass


def fullt(brade):
    """True om brädet saknar tomma rutor."""
    pass


def spela():
    """Spelar en omgång tre i rad i textläge."""
    pass


if __name__ == "__main__":
    spela()`,
t:py`def finns(n):
    return callable(ns.get(n))
# Steg 1
if finns("nytt_brade"):
    b, o = anropa(ns["nytt_brade"])
    check(b == [[" "] * 3 for _ in range(3)], "Steg 1: nytt_brade() ska ge tre rader med tre ' '.")
    if isinstance(b, list) and len(b) == 3:
        b[0][0] = "X"
        check(b[1][0] == " " and b[2][0] == " ", "Steg 1: raderna ska vara separata listor, inte alias.")
else:
    check(False, "Steg 1: funktionen nytt_brade saknas.")
# Steg 2
if finns("rita"):
    v, o = anropa(ns["rita"], [["X", "O", " "], [" ", "X", " "], [" ", " ", "O"]])
    check(v == "X|O| \n-+-+-\n |X| \n-+-+-\n | |O", "Steg 2: rita() ska returnera strängen enligt exemplet, fick " + repr(v) + ".")
else:
    check(False, "Steg 2: funktionen rita saknas.")
# Steg 3
if finns("placera"):
    b = [[" "] * 3 for _ in range(3)]
    v1, o = anropa(ns["placera"], b, 1, 2, "X")
    v2, o = anropa(ns["placera"], b, 1, 2, "O")
    v3, o = anropa(ns["placera"], b, 3, 0, "O")
    v4, o = anropa(ns["placera"], b, -1, 0, "O")
    check(v1 is True and b[1][2] == "X", "Steg 3: placera på en tom ruta ska sätta tecknet och ge True.")
    check(v2 is False and b[1][2] == "X", "Steg 3: placera på en upptagen ruta ska ge False och inte ändra brädet.")
    check(v3 is False and v4 is False, "Steg 3: rad eller kolumn utanför 0–2 ska ge False.")
else:
    check(False, "Steg 3: funktionen placera saknas.")
# Steg 4
if finns("vinnare") and finns("fullt"):
    fall = [([["X", "X", "X"], [" ", "O", " "], ["O", " ", " "]], "X"),
            ([["O", "X", " "], ["O", "X", " "], ["O", " ", "X"]], "O"),
            ([["X", "O", " "], [" ", "X", "O"], [" ", " ", "X"]], "X"),
            ([[" ", " ", "O"], [" ", "O", "X"], ["O", "X", "X"]], "O"),
            ([["X", "O", "X"], ["X", "O", "O"], ["O", "X", "X"]], None),
            ([[" "] * 3 for _ in range(3)], None)]
    fel = 0
    for b, svar in fall:
        v, o = anropa(ns["vinnare"], b)
        if v != svar:
            fel += 1
    check(fel == 0, "Steg 4: vinnare() gav fel svar i " + str(fel) + " av " + str(len(fall)) + " fall. Kontrollerar du rader, kolumner och båda diagonalerna?")
    v1, o = anropa(ns["fullt"], fall[4][0])
    v2, o = anropa(ns["fullt"], fall[0][0])
    check(v1 is True and v2 is False, "Steg 4: fullt() ska ge True för ett fullt bräde och False annars.")
else:
    check(False, "Steg 4: funktionerna vinnare och fullt behövs.")
# Steg 5
if finns("spela"):
    v, o = anropa(ns["spela"], indata=["1 1", "2 1", "1 2", "2 2", "1 3"])
    check("X vann!" in o, "Steg 5: med dragen 1 1, 2 1, 1 2, 2 2, 1 3 ska X vinna och 'X vann!' skrivas ut.")
    check("X|X|X" in o, "Steg 5: brädet ska ritas efter dragen, med rita().")
    v, o = anropa(ns["spela"], indata=["2 2", "2 2", "abc", "4 1", "1 1", "3 3", "1 2", "3 2", "1 3", "3 1"])
    check(o.count("Ogiltigt drag.") == 3 and "O vann!" in o, "Steg 5: upptagen ruta, text och 4 1 ska ge 'Ogiltigt drag.' tre gånger, och sedan ska O vinna.")
    v, o = anropa(ns["spela"], indata=["1 1", "1 2", "1 3", "2 2", "2 1", "2 3", "3 2", "3 1", "3 3"])
    check("Oavgjort!" in o and "vann" not in o, "Steg 5: ett fullt bräde utan vinnare ska ge 'Oavgjort!'.")
else:
    check(False, "Steg 5: funktionen spela saknas.")`
});

COURSE.labs.push({
id:'lab2', nr:2, after:10, short:'Lab 2: Orderanalys', title:'Laboration 2: Orderanalys',
file:'orderanalys.py',
lead:'Bygg ett analysverktyg för orderfilen med 5 000 ordrar. Labben samlar del B: klasser, filer, ordlistor, sortering och ett interaktivt menyprogram, och är det slags program som används i distribution och handel.',
intro:`<p>Filen <code>ordrar.csv</code> har kolumnerna <code>order_id, datum, region, produkt, antal, styckpris</code>. Omsättningen för en order är antal × styckpris. Skriv koden i tur och ordning och ge varje funktion och metod en docstring.</p>`,
steps:[
'Klassen <code>Order</code> med attributen <code>order_id</code> (int), <code>datum</code> (str), <code>region</code>, <code>produkt</code>, <code>antal</code> (int) och <code>styckpris</code> (float), och metoden <code>belopp()</code>. Funktionen <code>fran_rad(rad)</code> gör en CSV-rad till ett Order-objekt.',
'<code>las_ordrar(filnamn)</code> läser filen och returnerar en lista med Order-objekt, utan rubrikraden.',
'<code>summera(ordrar, falt)</code> returnerar en ordlista med omsättningen per <code>"region"</code>, <code>"produkt"</code> eller <code>"manad"</code>, där månaden är de sju första tecknen i datumet, till exempel <code>"2025-03"</code>.',
'<code>topplista(d, n)</code> returnerar en lista med de n paren <code>(nyckel, värde)</code> som har störst värde, i fallande ordning.',
'<code>main()</code> visar en meny: <code>1</code> omsättning per region, <code>2</code> per produkt, <code>3</code> de tre bästa månaderna, <code>4</code> avsluta. Ogiltigt val ger <code>Ogiltigt val.</code>. Resultaten skrivs ut som en tabell med namn och belopp.'],
hint:'Läs filen en gång i main() och skicka listan till summera. I summera kan du välja nyckel med if/elif på falt.',
stdin:'1\n3\n4',
s:py`class Order:
    """En order från orderfilen."""
    def __init__(self, order_id, datum, region, produkt, antal, styckpris):
        pass


def fran_rad(rad):
    """Gör en CSV-rad till ett Order-objekt."""
    pass


def las_ordrar(filnamn):
    """Returnerar en lista med Order-objekt från filen."""
    pass


def summera(ordrar, falt):
    """{nyckel: omsättning} där falt är "region", "produkt" eller "manad"."""
    pass


def topplista(d, n):
    """De n största paren (nyckel, värde), störst först."""
    pass


def main():
    """Menyprogram för orderanalysen."""
    pass


if __name__ == "__main__":
    main()`,
t:py`def finns(n):
    return callable(ns.get(n))
alla = []
with open("ordrar.csv", encoding="utf-8") as f:
    f.readline()
    for rad in f:
        d = rad.strip().split(",")
        alla.append((int(d[0]), d[1], d[2], d[3], int(d[4]), float(d[5])))
def facit(falt):
    r = {}
    for o in alla:
        k = o[2] if falt == "region" else o[3] if falt == "produkt" else o[1][:7]
        r[k] = r.get(k, 0) + o[4] * o[5]
    return r
# Steg 1
if isinstance(ns.get("Order"), type) and finns("fran_rad"):
    o, ut = anropa(ns["fran_rad"], "10001,2025-01-01,Gävle,Konsol,4,34.00\n")
    ok = (getattr(o, "order_id", None) == 10001 and getattr(o, "datum", None) == "2025-01-01" and getattr(o, "region", None) == "Gävle"
          and getattr(o, "produkt", None) == "Konsol" and getattr(o, "antal", None) == 4 and getattr(o, "styckpris", None) == 34.0)
    check(ok, "Steg 1: fran_rad ska ge ett Order-objekt med rätt attribut och typer.")
    check(ok and abs(o.belopp() - 136.0) < 1e-9, "Steg 1: belopp() ska ge antal × styckpris, här 136.0.")
else:
    check(False, "Steg 1: klassen Order och funktionen fran_rad behövs.")
# Steg 2
if finns("las_ordrar"):
    L, ut = anropa(ns["las_ordrar"], "ordrar.csv")
    check(isinstance(L, list) and len(L) == 5000, "Steg 2: las_ordrar ska ge 5000 Order-objekt, fick " + (str(len(L)) if isinstance(L, list) else repr(L)) + ".")
    check(isinstance(L, list) and len(L) > 0 and getattr(L[0], "order_id", None) == alla[0][0], "Steg 2: första ordern ska ha order_id " + str(alla[0][0]) + ". Hoppar du över rubriken?")
else:
    check(False, "Steg 2: funktionen las_ordrar saknas.")
    L = None
# Steg 3
if finns("summera") and isinstance(L, list) and len(L) == 5000:
    for falt in ("region", "produkt", "manad"):
        v, ut = anropa(ns["summera"], L, falt)
        f = facit(falt)
        ok = isinstance(v, dict) and set(v) == set(f) and all(abs(v[k] - f[k]) < 0.5 for k in f)
        check(ok, "Steg 3: summera(ordrar, " + repr(falt) + ") stämmer inte. Det ska bli " + str(len(f)) + " nycklar.")
else:
    check(False, "Steg 3: funktionen summera behövs, och las_ordrar måste fungera först.")
# Steg 4
if finns("topplista"):
    v, ut = anropa(ns["topplista"], {"a": 3, "b": 9, "c": 1, "d": 7}, 2)
    check(v == [("b", 9), ("d", 7)], "Steg 4: topplista({'a': 3, 'b': 9, 'c': 1, 'd': 7}, 2) ska ge [('b', 9), ('d', 7)], fick " + repr(v) + ".")
    v, ut = anropa(ns["topplista"], {"a": 1}, 5)
    check(v == [("a", 1)], "Steg 4: om n är större än antalet nycklar ska alla returneras.")
else:
    check(False, "Steg 4: funktionen topplista saknas.")
# Steg 5
if finns("main"):
    v, ut = anropa(ns["main"], indata=["1", "9", "2", "3", "4"])
    reg = facit("region"); prod = facit("produkt"); man = sorted(facit("manad").items(), key=lambda x: -x[1])[:3]
    check(all(r in ut for r in reg), "Steg 5: val 1 ska skriva ut alla sex regionerna.")
    check(all(p in ut for p in prod), "Steg 5: val 2 ska skriva ut alla åtta produkterna.")
    check(all(m[0] in ut for m in man), "Steg 5: val 3 ska skriva ut de tre bästa månaderna: " + ", ".join(m[0] for m in man) + ".")
    check("Ogiltigt val." in ut, "Steg 5: val 9 ska ge 'Ogiltigt val.'.")
else:
    check(False, "Steg 5: funktionen main saknas.")`
});
