/* Del A (läsperiod 3): modul 1–5 */
window.COURSE = window.COURSE || { modules: [], labs: [] };
const py = String.raw;

COURSE.modules.push({
id:'m1', nr:1, del:'A', short:'Källkod, tolk och typer', title:'Datorn, tolken och ditt första program',
read:'Zelle kap. 1–3',
lead:'En dator gör två saker: den räknar och den kommer ihåg resultaten. Mycket snabbt, men bara exakt det programmet säger. Ändra i programmet nedan och kör det.',
tool:{type:'sandbox',file:'kassa.py',code:py`# Ändra och tryck Kör
pris = 249
antal = 3
moms = 0.25
summa = pris * antal * (1 + moms)
print("Att betala:", summa, "kr")
print("Typ:", type(summa))`,
side:`<h3>Det här händer när du trycker Kör</h3><p>Python läser programmet uppifrån och ned, en rad i taget. Varje rad med <code>=</code> räknar ut värdet till höger och ger det ett namn till vänster. <code>print</code> visar ett värde i utdatafönstret.</p><p>Prova att:</p><ul><li>ändra <code>antal</code> till 10 och köra igen</li><li>skriva <code>pris = "249"</code> med citattecken. Vilket fel får du, och varför?</li><li>lägga till <code>print(type(antal))</code></li></ul><p class="note">Ctrl+Enter (Cmd+Enter på Mac) kör koden. Tab ger fyra mellanslag.</p>`},
sections:[
{h:'Källkod, tolk och hårdvara',html:`<p>Processorn kan bara utföra mycket enkla <b>maskininstruktioner</b>: hämta ett tal från minnet, addera två tal, hoppa till en annan instruktion. Ett program som du skriver är <b>källkod</b>, vanlig text som människor kan läsa.</p><p>Python är ett <b>tolkat språk</b>. När du kör ett program läser Python-tolken (CPython) källkoden, kontrollerar syntaxen och översätter den till <b>bytekod</b>, ett enklare mellanformat. Bytekoden körs sedan instruktion för instruktion av Pythons virtuella maskin, som i sin tur använder processorn och minnet.</p><p>Språk som C <b>kompileras</b> i stället i förväg till maskinkod. Det ger snabbare program, medan tolkningen gör Python lätt att experimentera med. Kör exemplet till höger för att se bytekoden för en enda rad Python.</p>`,
code:py`import dis
# Bytekoden för en rad Python
dis.dis("pris = antal * 249 + frakt")`},
{h:'Verktyg: editor, kommandorad och IDE',html:`<p>Ett Python-program är en textfil som slutar på <code>.py</code>. Du skriver den i en <b>textredigerare</b> och kör den från <b>kommandoraden</b> (Terminal på Mac och Linux, PowerShell på Windows) med <code>python3 hej.py</code>, eller <code>py hej.py</code> på Windows.</p><p>Skriver du bara <code>python3</code> startar det <b>interaktiva skalet</b> med prompten <code>&gt;&gt;&gt;</code>. Där visas värdet av varje uttryck direkt, vilket är bra för att prova saker men inte för program du vill spara.</p><p>En <b>IDE</b> (integrerad utvecklingsmiljö) samlar editor, körning och felsökning i ett fönster. Thonny är byggt för nybörjare, VS Code och PyCharm är vanliga i arbetslivet. Editorerna i den här kursen fungerar som en enkel IDE.</p>`,
side:`<div class="tbl"><table><thead><tr><th>Verktyg</th><th>Används till</th><th>Exempel</th></tr></thead><tbody><tr><td>Textredigerare</td><td>Skriva och spara källkod</td><td>VS Code, Notepad++</td></tr><tr><td>Kommandorad</td><td>Köra program, hantera filer</td><td><code>python3 hej.py</code></td></tr><tr><td>Interaktivt skal</td><td>Prova uttryck direkt</td><td><code>&gt;&gt;&gt; 7 / 2</code></td></tr><tr><td>IDE</td><td>Editor, körning och felsökning i ett</td><td>Thonny, PyCharm</td></tr></tbody></table></div>`},
{h:'Literaler, typer och variabler',html:`<p>En <b>literal</b> är ett värde skrivet direkt i koden: <code>42</code>, <code>3.14</code>, <code>"Gävle"</code>, <code>True</code>. Varje värde har en <b>typ</b> som avgör vad man kan göra med det: heltal (<code>int</code>), flyttal (<code>float</code>), text (<code>str</code>), sanningsvärden (<code>bool</code>) och <code>None</code>. Funktionen <code>type()</code> visar typen, och <code>int()</code>, <code>float()</code> och <code>str()</code> omvandlar.</p><p>Likhetstecknet är en <b>tilldelning</b>, inte ett matematiskt likhetstecken. <code>x = x + 1</code> betyder: ta det gamla värdet, lägg till ett och bind om x till resultatet. En variabel skapas, initieras, första gången den tilldelas. Python har inga separata deklarationer.</p><p>En bindning pekar på ett <b>värde</b>, inte på ett uttryck. Räknar du ut <code>area</code> från <code>radie</code> och sedan ändrar <code>radie</code>, ändras inte <code>area</code>.</p>`,
code:py`radie = 2.2
pi = 3.14159
area = pi * radie ** 2
radie = radie + 1
print(area)            # oförändrad
print(type(radie), int(3.9), float(3))`},
{h:'Uttryck, satser, in- och utmatning',html:`<p>Ett <b>uttryck</b> har ett värde: <code>7 // 2</code> är 3. En <b>sats</b> gör något: en tilldelning, ett anrop av <code>print</code>, en loop. Operatorerna följer vanliga prioritetsregler, med <code>**</code> först, sedan <code>*</code>, <code>/</code>, <code>//</code> och <code>%</code>, och sist <code>+</code> och <code>-</code>.</p><p><code>input()</code> skriver ut en fråga och returnerar det användaren skriver, <b>alltid som sträng</b>. Tal måste därför omvandlas: <code>alder = int(input("Ålder: "))</code>. I kursen läser input() från rutan Indata under editorn, en rad per anrop.</p>`,
side:`<div class="tbl"><table><thead><tr><th>Operator</th><th>Betyder</th><th>Exempel</th><th>Värde</th></tr></thead><tbody><tr><td><code>/</code></td><td>Division, alltid float</td><td><code>7 / 2</code></td><td>3.5</td></tr><tr><td><code>//</code></td><td>Heltalsdivision</td><td><code>7 // 2</code></td><td>3</td></tr><tr><td><code>%</code></td><td>Rest</td><td><code>7 % 2</code></td><td>1</td></tr><tr><td><code>**</code></td><td>Upphöjt till</td><td><code>7 ** 2</code></td><td>49</td></tr><tr><td><code>==</code></td><td>Lika med</td><td><code>7 == 7.0</code></td><td>True</td></tr></tbody></table></div>`}
],
checks:[
{h:'Skal eller program',code:py`type(5)
print(3.0 - 1)`,q:'Koden körs som ett program från en fil. Vad skrivs ut?',o:['int och sedan 2.0','2.0','2','Ingenting'],a:1,w:'type(5) räknas ut, men utan print visas värdet bara i det interaktiva skalet. 3.0 − 1 blir ett flyttal eftersom ett av talen är float.'},
{h:'Python är inte matematik',q:'Vilken rad är giltig Python?',o:['x + y = 2','x*x = 2','2 = x','xy = 2'],mono:1,a:3,w:'Till vänster om = måste det stå ett namn. xy är ett giltigt namn, så raden binder xy till 2. Python löser inga ekvationer.'},
{h:'Bindningar',code:py`guld_usa = 46
guld_uk = 27
guld_rumanien = 1
totalt = guld_usa + guld_uk + guld_rumanien
print(totalt)
guld_rumanien += 1
print(totalt)`,q:'Vad skrivs ut?',o:['74 och 74','74 och 75','74','75'],a:0,w:'totalt räknades ut en gång och bands till 74. Att guld_rumanien sedan binds om påverkar inte totalt.'},
{h:'Operatorer',code:py`print(7 // 2, 7 % 2, 2 ** 3)`,q:'Vad skrivs ut?',o:['3.5 1 6','3 1 8','3 0 8','3.5 1 8'],mono:1,a:1,w:'// är heltalsdivision, % ger resten och ** betyder upphöjt till.'},
{h:'Inmatning',code:py`a = input("Första: ")
b = input("Andra: ")
print(a + b)`,stdin:'4\n5',q:'Användaren skriver 4 och 5. Vad blir sista raden?',o:['9','45','Ett fel'],a:1,w:'input() returnerar strängar, och + sätter ihop strängar. För att räkna måste man skriva int(a) + int(b).'}
],
exercises:[
{h:'Problem Set 0: potens och logaritm',file:'ps0.py',stdin:'8\n3',d:`<p>MIT:s första uppgift: läs in två heltal x och y från användaren och skriv ut x upphöjt till y och 2-logaritmen av x, på var sin rad.</p><p>Indata 8 och 3 ska ge 512 och 3.0. Testet kör programmet med flera olika indata.</p>`,
s:py`import math
x = int(input("Ange x: "))
y = int(input("Ange y: "))
# Skriv ut x upphöjt till y

# Skriv ut log2 av x (tips: math.log2)
`,
t:py`for a, b in [(8, 3), (16, 2), (5, 0)]:
    n, o = kor(src, [str(a), str(b)])
    tal = [r.split(":")[-1].strip() for r in o.strip().splitlines()]
    tal = [t for t in tal if t]
    ok = len(tal) >= 2 and tal[-2] == str(a ** b) and abs(float(tal[-1]) - math.log2(a)) < 1e-9
    check(ok, "Med x = " + str(a) + " och y = " + str(b) + " ska de två sista raderna vara " + str(a ** b) + " och " + str(math.log2(a)) + ".")`,
hint:'Potens skrivs <code>x ** y</code>. <code>math.log2(x)</code> ger 2-logaritmen. Ett <code>print</code> per rad.',
sol:py`import math
x = int(input("Ange x: "))
y = int(input("Ange y: "))
print(x ** y)
print(math.log2(x))`},
{h:'Byt plats på två värden',file:'byt.py',d:`<p>Efter koden ska <code>a</code> ha <code>b</code>:s gamla värde och tvärtom. Skriv inte in siffrorna igen, utan använd variablerna.</p><p>Det är ett klassiskt test på bindningar: om du skriver <code>a = b</code> först, vad händer då med a:s gamla värde?</p>`,
s:py`a = 5
b = 9
# Byt plats på värdena så att a blir 9 och b blir 5


print(a, b)`,
t:py`check(ns.get("a") == 9 and ns.get("b") == 5, "Efter din kod ska a vara 9 och b vara 5. Nu är a = " + str(ns.get("a")) + " och b = " + str(ns.get("b")) + ".")
if "a = 5" in src and "b = 9" in src:
    n, o = kor(src.replace("a = 5", "a = 1", 1).replace("b = 9", "b = 2", 1))
    check(n.get("a") == 2 and n.get("b") == 1, "Med a = 1 och b = 2 ska resultatet bli a = 2 och b = 1. Har du skrivit in siffrorna direkt?")
else:
    check(False, "Låt raderna a = 5 och b = 9 stå kvar, testet byter ut dem.")`,
hint:'Spara a:s värde i en tredje variabel, till exempel <code>temp = a</code>, innan du binder om a.',
sol:py`a = 5
b = 9
temp = a
a = b
b = temp
print(a, b)`,sn:'Python har också kortformen a, b = b, a'},
{h:'Sekunder till timmar, minuter och sekunder',file:'tid.py',stdin:'4000',d:`<p>Ett system loggar svarstider i sekunder. Läs in ett antal sekunder och räkna om till hela timmar, minuter och resterande sekunder i variablerna <code>timmar</code>, <code>minuter</code> och <code>rest</code>.</p><p>4000 sekunder ska bli 1 h 6 min 40 s.</p>`,
s:py`sekunder = int(input("Antal sekunder: "))
timmar = 0
minuter = 0
rest = 0
# Räkna ut timmar, minuter och rest med // och %

print(timmar, "h", minuter, "min", rest, "s")`,
t:py`for s, f in [(4000, (1, 6, 40)), (7322, (2, 2, 2)), (59, (0, 0, 59))]:
    n, o = kor(src, [str(s)])
    g = (n.get("timmar"), n.get("minuter"), n.get("rest"))
    check(g == f, str(s) + " sekunder ska bli " + str(f[0]) + " h " + str(f[1]) + " min " + str(f[2]) + " s, du fick " + str(g[0]) + " h " + str(g[1]) + " min " + str(g[2]) + " s.")`,
hint:'<code>sekunder // 3600</code> ger hela timmar. Det som blir över är <code>sekunder % 3600</code>, och samma knep med 60 ger minuter och sekunder.',
sol:py`sekunder = int(input("Antal sekunder: "))
timmar = sekunder // 3600
minuter = sekunder % 3600 // 60
rest = sekunder % 60
print(timmar, "h", minuter, "min", rest, "s")`}
],
quiz:[
{q:'Vad gör Python-tolken när du kör ett program?',o:['Översätter källkoden till bytekod och kör den i en virtuell maskin','Skickar källkoden direkt till processorn','Kompilerar programmet till en .exe-fil'],a:0,w:'Processorn förstår inte Python. Tolken översätter till bytekod som Pythons virtuella maskin kör.'},
{q:'Vad gör likhetstecknet i x = 3 + 4?',o:['Kontrollerar om x är lika med 7','Räknar ut högerledet och binder namnet x till 7','Skapar en ekvation som Python löser'],a:1,w:'= är tilldelning. För att jämföra använder man ==.'},
{q:'Vad blir float(3) och int(3.9)?',o:['3.0 och 4','3.0 och 3','3 och 3.9'],a:1,w:'int() kapar decimalerna, den avrundar inte. För avrundning finns round().'},
{q:'Vilken typ returnerar input()?',o:['int','Den typ användaren skriver','str'],a:2,w:'input() returnerar alltid en sträng. Omvandla med int() eller float() när du behöver räkna.'},
{q:'Vad skriver du i kommandoraden för att köra filen hej.py?',o:['run hej.py','python3 hej.py','>>> hej.py'],a:1,w:'python3 hej.py startar tolken med filen. På Windows fungerar också py hej.py.'}
]
});

COURSE.modules.push({
id:'m2', nr:2, del:'A', short:'Villkor och loopar', title:'Villkor och loopar',
read:'Zelle kap. 7–8',
lead:'Ett program som bara går rakt igenom gör alltid samma sak. Med villkor väljer programmet väg, och med loopar upprepar det steg tills ett mål är nått. Stega dig igenom loopen och se hur variablerna ändras.',
tool:{type:'stepper'},
sections:[
{h:'Jämförelser och förgrening',html:`<p>Jämförelser ger ett <code>bool</code>-värde: <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code> och <code>&gt;=</code>. Villkor kombineras med <code>and</code>, <code>or</code> och <code>not</code>.</p><p>Med <code>if</code>, <code>elif</code> och <code>else</code> väljer programmet väg. Python prövar villkoren uppifrån och kör <b>första</b> blocket vars villkor är sant. Resten hoppas över.</p><p>Det som hör till ett block bestäms av <b>indraget</b>, normalt fyra mellanslag. Fel indrag ger antingen ett IndentationError eller ett program som gör något annat än du tror.</p>`,
code:py`ko = 37
if ko > 50:
    print("Akut: ta in extra personal")
elif ko > 30:
    print("Bevaka kön")
else:
    print("Normalläge")
print("Klart")`},
{h:'while: upprepa tills ett villkor blir falskt',html:`<p>En <b>while-loop</b> upprepar sitt block så länge villkoret är sant. Villkoret prövas före varje varv, som stegaren högst upp visar. Något i blocket måste så småningom göra villkoret falskt, annars fastnar programmet i en oändlig loop. Kod som kör längre än 12 sekunder stoppas här.</p><p>while passar när du inte vet i förväg hur många varv som behövs: spara tills målet är nått, fråga tills svaret är giltigt, sök tills du hittar.</p>`,
code:py`kapital = 10000
ar = 0
while kapital < 15000:
    kapital = kapital * 1.07
    ar = ar + 1
print("Efter", ar, "år:", round(kapital), "kr")`},
{h:'for, range, break och continue',html:`<p>En <b>for-loop</b> går igenom en följd av värden. <code>range(start, stop, steg)</code> ger talen från start upp till, men inte med, stop. <code>range(5)</code> ger 0, 1, 2, 3, 4.</p><p><code>break</code> avbryter den innersta loopen direkt. <code>continue</code> hoppar över resten av varvet och går vidare till nästa. Båda fungerar i for och while.</p><p>Varje for-loop kan skrivas som en while-loop, men inte tvärtom, eftersom for kräver att man vet vad man ska gå igenom.</p>`,
code:py`for manad in range(1, 13):
    if manad == 7:
        continue        # semester, ingen fakturering
    if manad == 11:
        break           # avslutas i förtid
    print("Faktura månad", manad)`}
],
checks:[
{h:'Strängar och upprepning',code:py`once = "umbr"
repeat = "ella"
u = once + (repeat + " ") * 4
print(u)`,q:'Vad skrivs ut?',o:['umbrella ella ella ella','umbrellaellaellaella','umbrella','umbrella4'],mono:1,a:0,w:'* upprepar strängen "ella " fyra gånger och + sätter ihop. Det blir även ett mellanslag sist.'},
{h:'Jämförelser',code:py`plugg_tid = 15
somn_tid = 8
print(somn_tid > plugg_tid)
harleda = True
dricka = False
bada = dricka and harleda
print(bada)`,q:'Vad skrivs ut?',o:['False och False','False och True','True och False','True och True'],a:0,w:'8 > 15 är False. and blir bara True om båda leden är True, och dricka är False.'},
{h:'Förgrening',code:py`x = 0.0
y = 5.0
if x == y:
    if y != 0:
        print("x / y är", x / y)
elif x < y:
    print("x är mindre")
else:
    print("y är mindre")`,q:'Vad skrivs ut?',o:['x är mindre','y är mindre','x / y är 0.0'],a:0,w:'x == y är falskt, så hela det inre blocket hoppas över. Sedan prövas elif, och 0 < 5 är sant.'},
{h:'Vilsna skogen',code:py`n = input("Gå vänster eller höger? ")
while n == "höger":
    n = input("Gå vänster eller höger? ")
print("Du hittade ut ur skogen!")`,stdin:'Höger',q:'Användaren skriver Höger med stort H. Vad händer?',o:['Frågan ställs igen','Du hittade ut ur skogen! skrivs ut'],a:1,w:'Jämförelser av strängar skiljer på stora och små bokstäver. "Höger" == "höger" är False, så loopen körs aldrig.'},
{h:'for och break',code:py`summa = 0
for i in range(5, 11, 2):
    summa += i
    if summa == 5:
        break
    summa += 1
print(summa)`,q:'Vad skrivs ut?',o:['5','6','21','24'],a:0,w:'range(5, 11, 2) börjar på 5. Redan första varvet blir summa 5, och break avbryter innan summa += 1.'},
{h:'continue',code:py`for i in range(6):
    if i % 2 == 0:
        continue
    print(i, end=" ")`,q:'Vad skrivs ut?',o:['0 2 4','1 3 5','0 1 2 3 4 5'],mono:1,a:1,w:'continue hoppar över resten av varvet för de jämna talen, så bara de udda skrivs ut.'}
],
exercises:[
{h:'Summera jämna tal',file:'jamna.py',d:`<p>Lägg ihop alla jämna tal från 1 till och med 100 med en loop och lagra resultatet i <code>summa</code>.</p><p>Två vanliga sätt: loopa över alla tal och testa med <code>%</code>, eller låt <code>range</code> hoppa direkt mellan de jämna talen.</p>`,
s:py`summa = 0
# Lägg ihop alla jämna tal från 1 till och med 100


print(summa)`,
t:py`check(ns.get("summa") == 2550, "summa ska bli 2550, nu är den " + str(ns.get("summa")) + ". Kommer 100 med?")
check("for" in src or "while" in src, "Använd en loop, for eller while.")
check("2550" not in src, "Skriv inte in svaret direkt i koden.")`,
hint:'<code>range(2, 101, 2)</code> ger 2, 4, …, 100. Stop tas inte med, därför 101.',
sol:py`summa = 0
for i in range(2, 101, 2):
    summa += i
print(summa)`},
{h:'FizzBuzz',file:'fizzbuzz.py',stdin:'15',d:`<p>Läs in ett tal n och skriv ut talen 1 till n, ett per rad, med tre undantag:</p><ul><li>tal delbara med 3 ersätts med <code>Fizz</code></li><li>tal delbara med 5 ersätts med <code>Buzz</code></li><li>tal delbara med både 3 och 5 ersätts med <code>FizzBuzz</code></li></ul>`,
s:py`n = int(input("Hur långt? "))
for i in range(1, n + 1):
    # Skriv ut i, Fizz, Buzz eller FizzBuzz
    print(i)`,
t:py`def facit(n):
    f = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            f.append("FizzBuzz")
        elif i % 3 == 0:
            f.append("Fizz")
        elif i % 5 == 0:
            f.append("Buzz")
        else:
            f.append(str(i))
    return f
for n in (15, 31):
    nn, o = kor(src, [str(n)])
    rader = [r.strip() for r in o.strip().splitlines() if r.strip() and "?" not in r]
    f = facit(n)
    fel = [i for i in range(n) if i >= len(rader) or rader[i] != f[i]]
    if len(rader) > n:
        fel.append(n)
    check(not fel, "Med n = " + str(n) + " ska det bli " + str(n) + " rader." + ("" if not fel or fel[0] >= n else " Rad " + str(fel[0] + 1) + " ska vara " + f[fel[0]] + "."))`,
hint:'Testa delbarhet med både 3 och 5 först, till exempel <code>i % 15 == 0</code>. Annars fångar <code>i % 3 == 0</code> talet 15 innan du kommer dit.',
sol:py`n = int(input("Hur långt? "))
for i in range(1, n + 1):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`},
{h:'När har kapitalet fördubblats?',file:'dubbla.py',stdin:'5',d:`<p>Läs in en årlig ränta i procent. 10 000 kr växer med räntan varje år. Räkna med en while-loop ut hur många hela år det tar innan kapitalet är minst 20 000 kr och lagra svaret i <code>ar</code>.</p><p>Jämför med tumregeln från System Dynamics-kursen: fördubblingstiden är ungefär 70 delat med räntan i procent.</p>`,
s:py`ranta = float(input("Ränta i procent: ")) / 100
kapital = 10000
ar = 0
# Låt kapitalet växa ett år i taget tills det är minst 20000


print(ar, "år")`,
t:py`check("while" in src, "Använd en while-loop.")
for p, f in [("5", 15), ("10", 8), ("2", 36)]:
    n, o = kor(src, [p])
    check(n.get("ar") == f, "Med " + p + " % ränta ska det ta " + str(f) + " år, du fick " + str(n.get("ar")) + ".")`,
hint:'Villkoret är <code>while kapital &lt; 20000:</code>. I blocket multiplicerar du kapitalet med <code>(1 + ranta)</code> och ökar <code>ar</code> med 1.',
sol:py`ranta = float(input("Ränta i procent: ")) / 100
kapital = 10000
ar = 0
while kapital < 20000:
    kapital = kapital * (1 + ranta)
    ar += 1
print(ar, "år")`,sn:'70 / 5 = 14, nära de 15 år loopen ger'}
],
quiz:[
{q:'Vad avgör vilka rader som hör till ett if-block i Python?',o:['Klammerparenteser','Indraget','Tomma rader'],a:1,w:'Indraget är en del av syntaxen. Alla rader med samma indrag efter kolonet hör till blocket.'},
{q:'När passar en while-loop bättre än en for-loop?',o:['När antalet varv inte är känt i förväg','När man går igenom range(10)','Aldrig, for räcker alltid'],a:0,w:'while upprepar tills ett villkor blir falskt, till exempel tills ett sparmål är nått.'},
{q:'Vilka tal ger range(2, 10, 3)?',o:['2, 5, 8','2, 5, 8, 11','3, 6, 9'],a:0,w:'Start 2, steg 3, och stop 10 tas aldrig med.'},
{q:'Vad är skillnaden mellan break och continue?',o:['break avslutar loopen, continue hoppar till nästa varv','continue avslutar loopen, break hoppar till nästa varv','Ingen skillnad'],a:0,w:'break lämnar den innersta loopen helt. continue hoppar bara över resten av det aktuella varvet.'},
{q:'Vad blir not (3 > 2 and 1 == 2)?',o:['True','False'],a:0,w:'3 > 2 är True och 1 == 2 är False. True and False blir False, och not False är True.'}
]
});

COURSE.modules.push({
id:'m3', nr:3, del:'A', short:'Funktioner och moduler', title:'Funktioner och moduler',
read:'Zelle kap. 6',
lead:'En funktion ger ett namn åt en bit kod som löser ett delproblem. Det gör program kortare, lättare att testa och lättare att läsa. Kör programmet och ändra momssatsen.',
tool:{type:'sandbox',file:'moms.py',code:py`def moms(belopp, sats=0.25):
    """Returnerar momsen på ett belopp."""
    return belopp * sats

def pris_inkl_moms(belopp, sats=0.25):
    """Returnerar beloppet inklusive moms."""
    return belopp + moms(belopp, sats)

print(pris_inkl_moms(200))
print(pris_inkl_moms(200, sats=0.12))
print(moms.__doc__)`,
side:`<h3>Läs koden som en verksamhetsbeskrivning</h3><p><code>def</code> definierar en funktion men kör den inte. Först när den <b>anropas</b>, till exempel <code>pris_inkl_moms(200)</code>, körs koden med <code>belopp</code> bundet till 200.</p><p><code>return</code> skickar tillbaka ett värde till den som anropade. Funktionen <code>pris_inkl_moms</code> använder i sin tur <code>moms</code>: problemet är <b>nedbrutet</b> i delar.</p><p>Texten inom tre citattecken är en <b>docstring</b> som beskriver vad funktionen gör.</p>`},
sections:[
{h:'Definiera och anropa',html:`<p>En funktion har ett namn, <b>parametrar</b> inom parentes och en kropp. När den anropas binds parametrarna till <b>argumenten</b>, värdena i anropet. <code>return</code> avslutar funktionen och ger anroparen ett värde. Saknas return returneras <code>None</code>.</p><p>Skillnaden mellan <code>return</code> och <code>print</code> är central: print visar något för en människa, return ger ett värde som programmet kan räkna vidare med.</p><p>Funktioner ger <b>nedbrytning</b> (dela upp ett problem i delar) och <b>abstraktion</b> (använd en del utan att tänka på hur den fungerar inuti). Du använder redan <code>len</code> och <code>print</code> på det sättet.</p>`,
code:py`def kvadrat(x):
    return x * x

def skriv_kvadrat(x):
    print(x * x)

a = kvadrat(4)        # a blir 16
b = skriv_kvadrat(4)  # skriver 16, b blir None
print(a, b)`},
{h:'Lokala variabler och räckvidd',html:`<p>Varje anrop får en egen <b>ram</b> med sina variabler. Parametrar och variabler som skapas i en funktion är <b>lokala</b>: de finns bara under anropet och syns inte utanför.</p><p>En funktion kan läsa en global variabel, men tilldelar den något skapas en ny lokal variabel med samma namn. Det kallas <b>räckvidd</b> (scope). Låt funktioner få indata via parametrar och lämna resultat via return, så blir de lätta att förstå och testa.</p>`,
code:py`x = 5
def f(y):
    x = y * 2        # ny lokal x
    return x
print(f(3), x)       # 6 5`},
{h:'Standardvärden, nyckelordsargument och funktioner som värden',html:`<p>En parameter kan ha ett <b>standardvärde</b>, <code>def moms(belopp, sats=0.25)</code>, och då kan argumentet utelämnas. Med <b>nyckelordsargument</b> anger man namnet i anropet, <code>moms(100, sats=0.12)</code>, vilket gör koden tydligare.</p><p>Funktioner är också värden. De kan skickas som argument till andra funktioner, till exempel <code>sorted(lista, key=len)</code>.</p>`,
code:py`def tillampa(f, varden):
    return [f(v) for v in varden]

def dubbel(x):
    return 2 * x

print(tillampa(dubbel, [1, 2, 3]))
print(sorted(["Umeå", "Gävle", "Malmö"], key=len))`},
{h:'Moduler och standardbiblioteket',html:`<p>En <b>modul</b> är en fil med funktioner och variabler. <code>import math</code> ger tillgång till <code>math.sqrt</code>, <code>math.pi</code> och mycket mer. <code>from random import randint</code> hämtar ett enskilt namn. Pythons <b>standardbibliotek</b> innehåller hundratals moduler: <code>math</code>, <code>random</code>, <code>statistics</code>, <code>datetime</code>, <code>csv</code>.</p><p>Varje .py-fil du skriver är också en modul. Lägger du funktioner i <code>berakningar.py</code> kan ett annat program skriva <code>import berakningar</code>. Raden <code>if __name__ == "__main__":</code> gör att koden under den bara körs när filen startas direkt, inte när den importeras.</p>`,
code:py`import math
from statistics import mean, median

print(math.sqrt(2), math.pi)
print(mean([3, 5, 10]), median([3, 5, 10]))

def main():
    print("Körs bara när filen startas direkt")

if __name__ == "__main__":
    main()`}
],
checks:[
{h:'Hur många rader?',code:py`def add(x, y):
    return x + y
def mult(x, y):
    print(x * y)
add(1, 2)
print(add(2, 3))
mult(3, 4)
print(mult(4, 5))`,q:'Hur många rader skrivs ut totalt?',o:['0','2','4','5'],a:2,w:'add(1, 2) skriver inget. print(add(2, 3)) ger 5. mult(3, 4) skriver 12. print(mult(4, 5)) ger först 20 och sedan None, eftersom mult saknar return.'},
{h:'Funktion som argument',code:py`def sq(func, x):
    y = x ** 2
    return func(y)
def f(x):
    return x ** 2
print(sq(f, 2))`,q:'Vad skrivs ut?',o:['4','8','16','Ett fel'],a:2,w:'sq räknar 2 ** 2 = 4 och anropar f(4), som ger 16.'},
{h:'Räckvidd',code:py`x = 5
def f():
    x = 10
    return x
print(f(), x)`,q:'Vad skrivs ut?',o:['10 10','10 5','5 5'],mono:1,a:1,w:'x = 10 i funktionen skapar en lokal variabel. Den globala x är fortfarande 5.'},
{h:'return eller print',code:py`def dubbel(n):
    print(n * 2)
resultat = dubbel(4)
print(resultat)`,q:'Vad skrivs ut?',o:['8 och 8','8 och None','None'],a:1,w:'dubbel skriver ut 8 men returnerar inget, alltså None.'},
{h:'Standardvärde',code:py`def h(a, b=2):
    return a * b
print(h(3), h(3, 3), h(b=4, a=1))`,q:'Vad skrivs ut?',o:['6 9 4','6 6 4','6 9 1'],mono:1,a:0,w:'Utan b används 2. Med nyckelordsargument spelar ordningen ingen roll.'}
],
exercises:[
{h:'Medelvärde',file:'medel.py',d:`<p>Skriv funktionen <code>medel(a, b, c)</code> som <b>returnerar</b> medelvärdet av tre tal. Funktionen ska inte skriva ut något.</p>`,
s:py`def medel(a, b, c):
    """Returnerar medelvärdet av a, b och c."""
    pass


print(medel(2, 4, 9))`,
t:py`f = ns.get("medel")
check(callable(f), "Funktionen medel saknas.")
if callable(f):
    for args, svar in [((2, 4, 9), 5), ((1, 1, 1), 1), ((0, 0, 1), 1 / 3), ((-3, 3, 6), 2)]:
        v, o = anropa(f, *args)
        check(v is not None and abs(v - svar) < 1e-9, "medel" + str(args) + " ska returnera " + str(round(svar, 4)) + ", fick " + str(v) + ".")
    v, o = anropa(f, 1, 2, 3)
    check(o == "", "Funktionen ska returnera värdet, inte skriva ut det.")`,
hint:'<code>return (a + b + c) / 3</code>. Glöm inte parentesen.',
sol:py`def medel(a, b, c):
    """Returnerar medelvärdet av a, b och c."""
    return (a + b + c) / 3


print(medel(2, 4, 9))`},
{h:'Är det ett primtal?',file:'primtal.py',d:`<p>Skriv <code>ar_primtal(n)</code> som returnerar <code>True</code> om heltalet n är ett primtal och annars <code>False</code>. Tal mindre än 2 är inte primtal.</p><p>Använd sedan funktionen för att skriva ut alla primtal under 30.</p>`,
s:py`def ar_primtal(n):
    """Returnerar True om n är ett primtal."""
    pass


for tal in range(30):
    if ar_primtal(tal):
        print(tal, end=" ")`,
t:py`f = ns.get("ar_primtal")
check(callable(f), "Funktionen ar_primtal saknas.")
if callable(f):
    prim = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 97, 7919}
    fel = []
    for n in list(range(-2, 30)) + [91, 97, 7919, 7917]:
        v, o = anropa(f, n)
        if v is not (n in prim):
            fel.append(n)
    check(not fel, "Fel svar för " + ", ".join(str(x) for x in fel[:6]) + ".")`,
hint:'Returnera False om n &lt; 2. Loopa sedan över <code>range(2, n)</code> och returnera False så fort <code>n % d == 0</code>. Klarar loopen sig hela vägen returnerar du True.',
sol:py`def ar_primtal(n):
    """Returnerar True om n är ett primtal."""
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


for tal in range(30):
    if ar_primtal(tal):
        print(tal, end=" ")`,sn:'det räcker att testa delare upp till roten ur n'},
{h:'Kvadratrot med Herons metod',file:'heron.py',d:`<p>Skriv <code>kvadratrot(x, epsilon=1e-9)</code> som räknar ut √x med Herons metod: börja med gissningen <code>g = x / 2</code> och ersätt den med <code>(g + x / g) / 2</code> tills <code>abs(g * g - x) &lt; epsilon</code>. Använd inte <code>math.sqrt</code> eller <code>** 0.5</code>.</p><p>Receptet är över 2000 år gammalt och ett exempel på imperativ kunskap: steg som leder till svaret.</p>`,
s:py`def kvadratrot(x, epsilon=1e-9):
    """Returnerar en approximation av roten ur x (x > 0)."""
    g = x / 2
    # Förbättra gissningen tills den är nära nog
    return g


print(kvadratrot(16), kvadratrot(2))`,
t:py`f = ns.get("kvadratrot")
check(callable(f), "Funktionen kvadratrot saknas.")
check("sqrt" not in src and "** 0.5" not in src and "**0.5" not in src, "Använd inte math.sqrt eller ** 0.5.")
if callable(f):
    for x in (16, 2, 1000, 0.25, 12345.678):
        v, o = anropa(f, x)
        check(v is not None and abs(v * v - x) < 1e-6, "kvadratrot(" + str(x) + ") gav " + str(v) + ", som i kvadrat inte ligger nära " + str(x) + ".")`,
hint:'<code>while abs(g * g - x) &gt;= epsilon:</code> och i loopen <code>g = (g + x / g) / 2</code>.',
sol:py`def kvadratrot(x, epsilon=1e-9):
    """Returnerar en approximation av roten ur x (x > 0)."""
    g = x / 2
    while abs(g * g - x) >= epsilon:
        g = (g + x / g) / 2
    return g


print(kvadratrot(16), kvadratrot(2))`}
],
quiz:[
{q:'I def area(bredd, hojd): vad är bredd och hojd?',o:['Argument','Parametrar','Globala variabler'],a:1,w:'Parametrarna står i definitionen. Argumenten är värdena i anropet, till exempel area(3, 4).'},
{q:'Vad returnerar en funktion som saknar return?',o:['0','En tom sträng','None'],a:2,w:'Utan return returnerar Python None.'},
{q:'Vad händer med en lokal variabel när funktionen är klar?',o:['Den finns kvar som global variabel','Den försvinner med anropets ram','Den sparas till nästa anrop'],a:1,w:'Lokala variabler lever bara under anropet.'},
{q:'Vad gör import math?',o:['Kopierar in all kod från math i filen','Ger tillgång till modulen via namnet math, till exempel math.sqrt','Installerar ett nytt paket'],a:1,w:'Modulen laddas och nås via sitt namn. Standardbiblioteket behöver inte installeras.'},
{q:'Varför delar man upp program i funktioner?',o:['Program blir snabbare','Delproblem kan lösas, testas och återanvändas var för sig','Python kräver det'],a:1,w:'Nedbrytning och abstraktion gör program lättare att förstå, testa och ändra.'}
]
});

COURSE.modules.push({
id:'m4', nr:4, del:'A', short:'Strängar och text', title:'Strängar och texthantering',
read:'Zelle kap. 5.1–5.8',
lead:'Text är den vanligaste datatypen i verkliga program: namn, adresser, loggrader, kommentarer. Python har kraftfulla verktyg för att dela upp, söka i och formatera text. Prova att ändra raden med städer.',
tool:{type:'sandbox',file:'text.py',code:py`rad = "  Gävle;Sundsvall;Umeå;Skellefteå  "
stader = rad.strip().split(";")
print(stader)
print(" | ".join(s.upper() for s in stader))
for s in stader:
    print(f"{s:<12}{len(s):>3} tecken, börjar på {s[0]}")`,
side:`<h3>Vad händer?</h3><p><code>strip()</code> tar bort mellanslag i början och slutet. <code>split(";")</code> delar strängen vid varje semikolon och ger en lista. <code>join</code> gör det omvända.</p><p>I sista loopen formaterar en <b>f-sträng</b> varje rad: <code>{s:&lt;12}</code> vänsterjusterar på 12 tecken och <code>{len(s):&gt;3}</code> högerjusterar på 3.</p><p>Prova att lägga till en stad, eller byta <code>upper</code> mot <code>lower</code>.</p>`},
sections:[
{h:'Index och utsnitt',html:`<p>En sträng är en sekvens av tecken, och varje tecken har ett <b>index</b> som börjar på 0. <code>s[0]</code> är första tecknet och <code>s[-1]</code> det sista. Ett index utanför strängen ger IndexError.</p><p>Ett <b>utsnitt</b> (slice) skrivs <code>s[start:stop:steg]</code> och ger tecknen från start till, men inte med, stop. Utelämnade värden betyder "från början", "till slutet" och steg 1. <code>s[::-1]</code> vänder strängen.</p><p>Strängar är <b>oföränderliga</b>: <code>s[0] = "y"</code> ger ett fel. Man skapar en ny sträng i stället: <code>s = "y" + s[1:]</code>.</p>`,
code:py`s = "Gävle"
#    G  ä  v  l  e
#    0  1  2  3  4
#   -5 -4 -3 -2 -1
print(s[0], s[-1])
print(s[1:4], s[::2], s[::-1])`},
{h:'Strängmetoder',html:`<p>En <b>metod</b> är en funktion som hör till ett objekt och anropas med punkt: <code>namn.upper()</code>. Strängmetoder ändrar aldrig originalet utan returnerar en ny sträng.</p><p>Två metoder används hela tiden vid databehandling: <code>split</code> delar en rad i delar och <code>strip</code> tar bort radbrytningar och mellanslag. Tillsammans med <code>in</code>, som testar om en delsträng finns, klarar de det mesta.</p>`,
side:`<div class="tbl"><table><thead><tr><th>Metod</th><th>Exempel</th><th>Resultat</th></tr></thead><tbody><tr><td><code>upper</code>, <code>lower</code></td><td><code>"Gävle".upper()</code></td><td>GÄVLE</td></tr><tr><td><code>strip</code></td><td><code>" hej\\n".strip()</code></td><td>hej</td></tr><tr><td><code>split</code></td><td><code>"a,b,c".split(",")</code></td><td>['a', 'b', 'c']</td></tr><tr><td><code>join</code></td><td><code>"-".join(["a","b"])</code></td><td>a-b</td></tr><tr><td><code>replace</code></td><td><code>"3,5".replace(",", ".")</code></td><td>3.5</td></tr><tr><td><code>find</code></td><td><code>"Gävle".find("v")</code></td><td>2</td></tr><tr><td><code>count</code></td><td><code>"banan".count("a")</code></td><td>2</td></tr><tr><td><code>startswith</code></td><td><code>"SE123".startswith("SE")</code></td><td>True</td></tr></tbody></table></div>`},
{h:'Formatering med f-strängar',html:`<p>En <b>f-sträng</b> har ett f före citattecknet och kan innehålla uttryck inom klamrar: <code>f"Summa: {summa} kr"</code>. Efter ett kolon anger man format: <code>{x:.2f}</code> ger två decimaler, <code>{x:&gt;8}</code> högerjusterar i åtta tecken och <code>{x:,}</code> sätter tusentalsavgränsare.</p><p>Formatering gör rapporter och tabeller läsbara, vilket är en stor del av att skriva interaktiva program med textgränssnitt.</p>`,
code:py`varor = [("Skruv M6", 0.85, 1200), ("Hyllplan", 189.0, 14)]
print(f"{'Vara':<10}{'Pris':>8}{'Antal':>7}")
for namn, pris, antal in varor:
    print(f"{namn:<10}{pris:>8.2f}{antal:>7}")
print(f"Totalt: {sum(p * a for _, p, a in varor):,.2f} kr")`},
{h:'Loopa över text',html:`<p>En for-loop kan gå direkt över tecknen i en sträng: <code>for tecken in text:</code>. Det är grunden för att räkna, filtrera och omvandla text. Vill du ha index samtidigt använder du <code>enumerate(text)</code>.</p><p>Python 3 räknar <b>tecken</b>, inte byte, så å, ä och ö fungerar som vilka bokstäver som helst. Däremot är "A" och "a" olika tecken, så det är vanligt att börja med <code>text.lower()</code>.</p>`,
code:py`text = "Kundtjänsten var snabb och trevlig"
for i, tecken in enumerate(text):
    if tecken == " ":
        print("Mellanslag på index", i)
print(len(text.split()), "ord")`}
],
checks:[
{h:'Index och utsnitt',code:py`s = "6.00 is 6.0001 and 6.0002"
ny = ""
ny += s[-1]
ny += s[0]
ny += s[4::30]
ny += s[13:10:-1]
print(ny)`,q:'Vad skrivs ut?',o:['260000','26100','26 100','Ett fel'],mono:1,a:2,w:'s[-1] är "2" och s[0] är "6". s[4::30] börjar på index 4, ett mellanslag, och nästa steg hamnar utanför strängen. s[13:10:-1] går baklänges över index 13, 12 och 11 och ger "100".'},
{h:'Loopar över strängar',code:py`s1 = "mit u rock"
s2 = "i rule mit"
if len(s1) == len(s2):
    for c1 in s1:
        for c2 in s2:
            if c1 == c2:
                print("gemensam bokstav")
                break`,q:'Hur många gånger skrivs "gemensam bokstav" ut?',o:['5','6','7','10'],a:2,w:'För varje tecken i s1 som finns i s2 skrivs texten ut en gång, och break hindrar dubbletter. Bokstäverna o, c och k saknas i s2, så det blir 10 − 3 = 7 (mellanslagen räknas).'},
{h:'Oföränderlig',code:py`s = "hello"
s[0] = "y"
print(s)`,q:'Vad händer?',o:['yello skrivs ut','Ett TypeError','y skrivs ut'],a:1,w:'Strängar kan inte ändras på plats. Skapa en ny sträng i stället: s = "y" + s[1:].'},
{h:'f-strängar',code:py`pris = 1234.5
print(f"{pris:.2f}|{pris:>9.1f}|")`,q:'Vad skrivs ut?',o:['1234.50|   1234.5|','1234.5|1234.5|','1234.50|1234.5   |'],mono:1,a:0,w:':.2f ger två decimaler. :>9.1f högerjusterar med en decimal i nio tecken.'},
{h:'split',code:py`delar = "Gävle,,Umeå".split(",")
print(len(delar), delar[1] == "")`,q:'Vad skrivs ut?',o:['2 False','3 True','3 False'],mono:1,a:1,w:'Två kommatecken i rad ger en tom sträng emellan, så listan blir ["Gävle", "", "Umeå"].'}
],
exercises:[
{h:'Räkna vokaler',file:'vokaler.py',stdin:'Verksamhetsutveckling i Gävle',d:`<p>Skriv <code>antal_vokaler(text)</code> som returnerar antalet vokaler (a, e, i, o, u, y, å, ä, ö) i texten. Både stora och små bokstäver räknas.</p>`,
s:py`def antal_vokaler(text):
    """Returnerar antalet vokaler i text."""
    antal = 0
    # Gå igenom tecknen och räkna vokalerna
    return antal


print(antal_vokaler(input("Text: ")))`,
t:py`f = ns.get("antal_vokaler")
check(callable(f), "Funktionen antal_vokaler saknas.")
if callable(f):
    for t, svar in [("Verksamhetsutveckling i Gävle", 9), ("Åsa åt Ost", 4), ("xyz", 1), ("", 0), ("AEIOUYÅÄÖ", 9)]:
        v, o = anropa(f, t)
        check(v == svar, "antal_vokaler(" + repr(t) + ") ska bli " + str(svar) + ", fick " + str(v) + ".")`,
hint:'<code>for tecken in text.lower():</code> och sedan <code>if tecken in "aeiouyåäö":</code>.',
sol:py`def antal_vokaler(text):
    """Returnerar antalet vokaler i text."""
    antal = 0
    for tecken in text.lower():
        if tecken in "aeiouyåäö":
            antal += 1
    return antal


print(antal_vokaler(input("Text: ")))`},
{h:'Palindrom',file:'palindrom.py',stdin:'Ni talar bra latin',d:`<p>Ett palindrom läses likadant framifrån och bakifrån. Skriv <code>ar_palindrom(text)</code> som returnerar True om texten är ett palindrom när man bortser från mellanslag och skillnaden mellan stora och små bokstäver.</p><p>"Ni talar bra latin" är ett palindrom.</p>`,
s:py`def ar_palindrom(text):
    """True om text är ett palindrom (utan mellanslag, oavsett skiftläge)."""
    pass


print(ar_palindrom(input("Text: ")))`,
t:py`f = ns.get("ar_palindrom")
check(callable(f), "Funktionen ar_palindrom saknas.")
if callable(f):
    for t, svar in [("Ni talar bra latin", True), ("Gävle", False), ("Anna", True), ("a", True), ("Dromedar", False), ("Naturrutan", True)]:
        v, o = anropa(f, t)
        check(v is svar, "ar_palindrom(" + repr(t) + ") ska bli " + str(svar) + ", fick " + str(v) + ".")`,
hint:'Gör först <code>ren = text.lower().replace(" ", "")</code>. Jämför sedan med den baklänges strängen <code>ren[::-1]</code>.',
sol:py`def ar_palindrom(text):
    """True om text är ett palindrom (utan mellanslag, oavsett skiftläge)."""
    ren = text.lower().replace(" ", "")
    return ren == ren[::-1]


print(ar_palindrom(input("Text: ")))`},
{h:'Caesarchiffer',file:'caesar.py',d:`<p>Ett Caesarchiffer flyttar varje bokstav ett antal steg i alfabetet. Skriv <code>caesar(text, steg)</code> som flyttar de engelska gemenerna a–z <code>steg</code> steg framåt, med omstart efter z. Alla andra tecken ska vara oförändrade.</p><p><code>caesar("hej", 3)</code> blir "khm" och <code>caesar("xyz", 3)</code> blir "abc". MIT:s Problem Set 4 bygger vidare på samma idé.</p>`,
s:py`ALFABET = "abcdefghijklmnopqrstuvwxyz"

def caesar(text, steg):
    """Flyttar a-z steg steg framåt, övriga tecken oförändrade."""
    resultat = ""
    for tecken in text:
        # Lägg till det krypterade tecknet
        resultat += tecken
    return resultat


print(caesar("hej, världen!", 3))`,
t:py`f = ns.get("caesar")
check(callable(f), "Funktionen caesar saknas.")
if callable(f):
    for t, s, svar in [("hej", 3, "khm"), ("xyz", 3, "abc"), ("hej, världen!", 3, "khm, yäuoghq!"), ("abc", 26, "abc"), ("khm", -3, "hej"), ("Hej 2026", 1, "Hfk 2026")]:
        v, o = anropa(f, t, s)
        check(v == svar, "caesar(" + repr(t) + ", " + str(s) + ") ska bli " + repr(svar) + ", fick " + repr(v) + ".")`,
hint:'Om <code>tecken in ALFABET</code>: hitta platsen med <code>ALFABET.find(tecken)</code>, räkna ut <code>(plats + steg) % 26</code> och hämta den bokstaven. Annars lägger du till tecknet som det är.',
sol:py`ALFABET = "abcdefghijklmnopqrstuvwxyz"

def caesar(text, steg):
    """Flyttar a-z steg steg framåt, övriga tecken oförändrade."""
    resultat = ""
    for tecken in text:
        if tecken in ALFABET:
            ny = (ALFABET.find(tecken) + steg) % 26
            resultat += ALFABET[ny]
        else:
            resultat += tecken
    return resultat


print(caesar("hej, världen!", 3))`}
],
quiz:[
{q:"s = 'abcdef'. Vad är s[-2:]?",o:["'ef'","'fe'","'e'"],a:0,w:'Från näst sista tecknet till slutet, i vanlig ordning.'},
{q:'Vad returnerar "a b  c".split()?',o:["['a', 'b', '', 'c']","['a', 'b', 'c']","['a b  c']"],a:1,w:'Utan argument delar split vid alla blanktecken och hoppar över tomma delar.'},
{q:'Varför ändrar inte namn.upper() variabeln namn?',o:['Strängar är oföränderliga, metoden returnerar en ny sträng','upper fungerar bara på konstanter','Det gör den'],a:0,w:'Skriv namn = namn.upper() för att binda om namnet till den nya strängen.'},
{q:'Vad betyder {x:>8} i en f-sträng?',o:['x högerjusterat i 8 tecken','x med 8 decimaler','x större än 8'],a:0,w:'> högerjusterar, < vänsterjusterar och ^ centrerar.'},
{q:'Vad blir len("Skellefteå")?',o:['10','11','9'],a:0,w:'Python 3 räknar tecken, så å är ett tecken.'}
]
});

COURSE.modules.push({
id:'m5', nr:5, del:'A', short:'Listor och stackar', title:'Listor, tabeller och stackar',
read:'Zelle kap. 5 och 11.1–11.3',
lead:'En lista håller många värden i ordning under ett namn. Listor kan ändras, innehålla andra listor och användas som tabeller eller stackar. Kör koden och se hur ett veckoschema byggs som en tvådimensionell lista.',
tool:{type:'sandbox',file:'schema.py',code:py`dagar = ["mån", "tis", "ons", "tor", "fre"]
pass_per_dag = 3
schema = [[0] * pass_per_dag for _ in dagar]   # 5 rader, 3 kolumner

schema[1][2] = 4      # tisdag, tredje passet
schema[4][0] = 2
for dag, rad in zip(dagar, schema):
    print(dag, rad, "summa:", sum(rad))`,
side:`<h3>En tabell är en lista av listor</h3><p><code>schema[1]</code> är andra raden, tisdag, och <code>schema[1][2]</code> är tredje värdet i den raden. Första index väljer rad, andra väljer kolumn.</p><p>Raden <code>[[0] * 3 for _ in dagar]</code> skapar en <b>ny</b> rad för varje dag. Prova att byta mot <code>[[0] * 3] * 5</code> och kör igen. Vad händer när du ändrar en cell, och varför?</p>`},
sections:[
{h:'Listor och listmetoder',html:`<p>En lista skrivs inom hakparenteser, <code>[3, 5, 8]</code>, och kan innehålla värden av alla typer. Index och utsnitt fungerar som för strängar, men listor är <b>muterbara</b>: <code>L[0] = 10</code> ändrar listan på plats.</p><p>De viktigaste metoderna är <code>append</code> (lägg till sist), <code>insert</code>, <code>remove</code> (ta bort första förekomsten), <code>pop</code> (ta bort och returnera), <code>sort</code> och <code>reverse</code>. Observera att <code>L.sort()</code> sorterar listan på plats och returnerar None, medan <code>sorted(L)</code> returnerar en ny sorterad lista.</p>`,
code:py`ko = ["Ada", "Bo"]
ko.append("Cia")
ko.insert(0, "Dan")
forst = ko.pop(0)
print(forst, ko, len(ko))
tal = [5, 2, 9]
print(sorted(tal), tal, tal.sort(), tal)`},
{h:'Alias och kopior',html:`<p>En tilldelning <code>B = A</code> kopierar inte listan. Båda namnen pekar på <b>samma</b> lista, de är <b>alias</b>. Ändrar du via det ena namnet syns ändringen via det andra. Det är en vanlig källa till buggar.</p><p>En kopia skapas med <code>A[:]</code>, <code>list(A)</code> eller <code>A.copy()</code>. Funktioner som tar emot en lista får också ett alias, så en funktion kan ändra den lista som skickas in.</p>`,
code:py`A = [1, 2, 3]
B = A          # alias
C = A[:]       # kopia
A.append(4)
print(B, C, B is A, C is A)`},
{h:'Listbyggare och loopar',html:`<p>En <b>listbyggare</b> (list comprehension) skapar en lista i ett uttryck: <code>[x * x for x in range(5)]</code> ger <code>[0, 1, 4, 9, 16]</code>. Med ett villkor sist filtrerar man: <code>[x for x in tal if x &gt; 0]</code>.</p><p>Vill du gå igenom en lista med index använder du <code>enumerate</code>, och vill du gå igenom två listor parallellt använder du <code>zip</code>.</p>`,
code:py`priser = [120, 85, 340, 49]
med_moms = [p * 1.25 for p in priser]
dyra = [p for p in priser if p > 100]
for i, p in enumerate(priser):
    print(i, p, med_moms[i])
print(dyra)`},
{h:'Tvådimensionella listor',html:`<p>En tabell, matris eller ett spelbräde lagras som en <b>lista av listor</b>: <code>M[rad][kolumn]</code>. Man går igenom den med två nästlade loopar, en för raderna och en för kolumnerna.</p><p>Skapa alltid raderna var för sig, till exempel med en listbyggare. <code>[[0] * 3] * 3</code> ger tre alias till <b>samma</b> rad, så en ändring syns i alla rader.</p>`,
code:py`M = [[1, 2, 3],
     [4, 5, 6]]
print(len(M), "rader och", len(M[0]), "kolumner")
for rad in M:
    for varde in rad:
        print(varde, end=" ")
    print()
kolumn1 = [rad[1] for rad in M]
print(kolumn1)`},
{h:'Stackar',html:`<p>En <b>stack</b> är en samling där det senast tillagda tas bort först (LIFO, last in first out), som en hög tallrikar. I Python är en lista en bra stack: <code>append</code> lägger på överst och <code>pop()</code> tar bort överst.</p><p>Stackar används för ångra-funktioner, för att kontrollera att parenteser är balanserade och internt i Python för att hålla reda på funktionsanrop.</p>`,
code:py`historik = []
for handling in ["skriv", "fetstil", "radera"]:
    historik.append(handling)
print("Ångra:", historik.pop())
print("Ångra:", historik.pop())
print("Kvar:", historik)`}
],
checks:[
{h:'Enkla listor',code:py`L = ["life", "answer", 42, 0]
for thing in L:
    if thing == 0:
        L[thing] = "universe"
    elif thing == 42:
        L[1] = "everything"
print(L)`,q:'Vad skrivs ut?',o:["['life', 'answer', 42, 0]","['universe', 'answer', 42, 0]","['universe', 'everything', 42, 0]","['life', 'everything', 42, 0]"],mono:1,a:2,w:'När thing är 42 ändras L[1]. När thing är 0 ändras L[0], eftersom thing används som index.'},
{h:'Listoperationer',code:py`L1 = ["re"]
L2 = ["mi"]
L3 = ["do"]
L4 = L1 + L2
L3.extend(L4)
L3.sort()
del L3[0]
L3.append(["fa", "la"])
print(L3)`,q:'Vad skrivs ut?',o:["['mi', 're', ['fa', 'la']]","['mi', 're', 'fa', 'la']","['re', 'mi', ['fa', 'la']]","['do', 'mi', ['fa', 'la']]"],mono:1,a:0,w:'L3 blir ["do", "re", "mi"], sorteras till ["do", "mi", "re"], första tas bort, och append lägger till hela listan som ett element.'},
{h:'Alias',code:py`L1 = ["bacon", "eggs"]
L2 = ["toast", "jam"]
brunch = L1
L1.append("juice")
brunch.extend(L2)
print(brunch)`,q:'Vad skrivs ut?',o:["['bacon', 'eggs', 'toast', 'jam']","['bacon', 'eggs', 'juice', 'toast', 'jam']","['bacon', 'eggs', 'juice', ['toast', 'jam']]"],mono:1,a:1,w:'brunch och L1 är samma lista. extend lägger till elementen ett och ett.'},
{h:'Fällan med tabeller',code:py`rutnat = [[0] * 3] * 3
rutnat[0][0] = 1
print(rutnat)`,q:'Vad skrivs ut?',o:['[[1, 0, 0], [0, 0, 0], [0, 0, 0]]','[[1, 0, 0], [1, 0, 0], [1, 0, 0]]','Ett fel'],mono:1,a:1,w:'* 3 upprepar referensen till samma rad, så alla tre raderna är samma lista.'},
{h:'Stack',code:py`stack = []
for c in "abc":
    stack.append(c)
print(stack.pop() + stack.pop())`,q:'Vad skrivs ut?',o:['ab','cb','ba'],mono:1,a:1,w:'pop tar det senast tillagda först: c och sedan b.'}
],
exercises:[
{h:'Ta bort dubbletter',file:'dubbletter.py',d:`<p>Skriv <code>utan_dubbletter(lista)</code> som returnerar en <b>ny</b> lista där varje värde bara förekommer en gång, i ordningen de först dök upp. Originallistan ska inte ändras.</p>`,
s:py`def utan_dubbletter(lista):
    """Returnerar en ny lista utan dubbletter, ordningen bevarad."""
    pass


print(utan_dubbletter([3, 1, 3, 2, 1]))`,
t:py`f = ns.get("utan_dubbletter")
check(callable(f), "Funktionen utan_dubbletter saknas.")
if callable(f):
    for L, svar in [([3, 1, 3, 2, 1], [3, 1, 2]), ([], []), (["a", "a", "a"], ["a"]), ([1, 2, 3], [1, 2, 3]), (["Gävle", "Umeå", "Gävle"], ["Gävle", "Umeå"])]:
        orig = list(L)
        v, o = anropa(f, L)
        check(v == svar, "utan_dubbletter(" + str(orig) + ") ska bli " + str(svar) + ", fick " + str(v) + ".")
        check(L == orig, "Originallistan " + str(orig) + " ändrades. Bygg en ny lista.")`,
hint:'Börja med <code>ny = []</code>. Loopa över listan och gör <code>ny.append(x)</code> bara om <code>x not in ny</code>.',
sol:py`def utan_dubbletter(lista):
    """Returnerar en ny lista utan dubbletter, ordningen bevarad."""
    ny = []
    for x in lista:
        if x not in ny:
            ny.append(x)
    return ny


print(utan_dubbletter([3, 1, 3, 2, 1]))`},
{h:'Rad- och kolumnsummor',file:'summor.py',d:`<p>En försäljningstabell har en rad per butik och en kolumn per månad. Skriv <code>radsummor(M)</code> som returnerar en lista med summan för varje rad, och <code>kolumnsummor(M)</code> som returnerar summan för varje kolumn. Alla rader är lika långa.</p>`,
s:py`def radsummor(M):
    """Summan av varje rad i M."""
    pass

def kolumnsummor(M):
    """Summan av varje kolumn i M."""
    pass


forsaljning = [[10, 20, 30],
               [5, 5, 5]]
print(radsummor(forsaljning), kolumnsummor(forsaljning))`,
t:py`r = ns.get("radsummor"); k = ns.get("kolumnsummor")
check(callable(r) and callable(k), "Båda funktionerna radsummor och kolumnsummor behövs.")
if callable(r) and callable(k):
    for M in ([[10, 20, 30], [5, 5, 5]], [[1]], [[1, 2], [3, 4], [5, 6]], [[0, 0, 0, 7]]):
        v, o = anropa(r, M)
        check(v == [sum(x) for x in M], "radsummor(" + str(M) + ") ska bli " + str([sum(x) for x in M]) + ", fick " + str(v) + ".")
        v, o = anropa(k, M)
        f = [sum(rad[j] for rad in M) for j in range(len(M[0]))]
        check(v == f, "kolumnsummor(" + str(M) + ") ska bli " + str(f) + ", fick " + str(v) + ".")`,
hint:'Radsummor: <code>[sum(rad) for rad in M]</code>. Kolumnsummor: loopa över kolumnindex <code>j in range(len(M[0]))</code> och summera <code>rad[j]</code> för varje rad.',
sol:py`def radsummor(M):
    """Summan av varje rad i M."""
    return [sum(rad) for rad in M]

def kolumnsummor(M):
    """Summan av varje kolumn i M."""
    summor = []
    for j in range(len(M[0])):
        s = 0
        for rad in M:
            s += rad[j]
        summor.append(s)
    return summor


forsaljning = [[10, 20, 30],
               [5, 5, 5]]
print(radsummor(forsaljning), kolumnsummor(forsaljning))`},
{h:'Balanserade parenteser',file:'parenteser.py',stdin:'(a[1] + {b})',d:`<p>Skriv <code>balanserad(text)</code> som returnerar True om alla parenteser <code>()</code>, <code>[]</code> och <code>{}</code> i texten är korrekt balanserade och nästlade. Övriga tecken ignoreras.</p><p>Använd en stack: lägg på varje vänsterparentes, och kontrollera vid varje högerparentes att den översta matchar.</p>`,
s:py`PAR = {")": "(", "]": "[", "}": "{"}

def balanserad(text):
    """True om parenteserna i text är balanserade."""
    stack = []
    for c in text:
        pass
    return len(stack) == 0


print(balanserad(input("Uttryck: ")))`,
t:py`f = ns.get("balanserad")
check(callable(f), "Funktionen balanserad saknas.")
if callable(f):
    for t, svar in [("(a[1] + {b})", True), ("(]", False), ("((", False), ("", True), ("())", False), ("{[()()]}", True), ("([)]", False), ("x)(", False)]:
        v, o = anropa(f, t)
        check(v is svar, "balanserad(" + repr(t) + ") ska bli " + str(svar) + ", fick " + str(v) + ".")`,
hint:'Om <code>c in "([{"</code>: <code>stack.append(c)</code>. Om <code>c in PAR</code>: returnera False om stacken är tom eller om <code>stack.pop() != PAR[c]</code>.',
sol:py`PAR = {")": "(", "]": "[", "}": "{"}

def balanserad(text):
    """True om parenteserna i text är balanserade."""
    stack = []
    for c in text:
        if c in "([{":
            stack.append(c)
        elif c in PAR:
            if not stack or stack.pop() != PAR[c]:
                return False
    return len(stack) == 0


print(balanserad(input("Uttryck: ")))`}
],
quiz:[
{q:'Vad är den viktigaste skillnaden mellan en lista och en sträng?',o:['Listor är muterbara, strängar är oföränderliga','Listor kan inte indexeras','Strängar kan innehålla tal'],a:0,w:'L[0] = 10 fungerar för listor men inte för strängar.'},
{q:'Vad returnerar L.sort()?',o:['Den sorterade listan','None','En kopia av L'],a:1,w:'sort sorterar på plats och returnerar None. Använd sorted(L) om du vill ha en ny lista.'},
{q:'Hur skapar man en oberoende kopia av listan A?',o:['B = A','B = A[:]','B == A'],a:1,w:'A[:], list(A) och A.copy() skapar kopior. B = A skapar ett alias.'},
{q:'M är en lista av listor. Vad betyder M[2][0]?',o:['Tredje raden, första kolumnen','Första raden, tredje kolumnen','Rad 2 kolumn 0 räknat från 1'],a:0,w:'Första index väljer rad, andra väljer kolumn, och båda börjar på 0.'},
{q:'Vilken princip gäller för en stack?',o:['Först in, först ut','Sist in, först ut','Minst först'],a:1,w:'LIFO: append lägger på överst och pop tar bort överst.'}
]
});
