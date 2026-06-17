voti = [82, 55, 91, 67, 78, 45, 88, 73, 95, 60]

giudizio = "ignoto"
voti_negativi = 0
voti_validi = 0
voti_positivi = 0
punteggio_tot = 0

for voto in voti:
    if voto > 100 or voto < 0:
        continue

    voti_validi += 1
    punteggio_tot += voto
    voti_positivi = voti_validi - voti_negativi

    if voto >= 90:
        giudizio = "Ottimo"        
    elif voto >= 75:
        giudizio = "Buono"         
    elif voto >= 60:
        giudizio = "Sufficiente"  
    else:
        giudizio = "Insufficiente" 
        voti_negativi += 1



    print(f"{(voto)} -> {giudizio}")

print(f"totale dei voti validi:{voti_validi}")
print(f"media: {punteggio_tot/voti_validi}")
print(f"voti sufficienti: {voti_positivi}. voti negativi: {voti_negativi}")

soglia = 60

voti_sufficenti = 0
voti_validi = 0
media_sufficiente = 0

while media_sufficiente < 70:
    print(soglia)
    voti_sufficenti = 0
    voti_validi = 0
    media_sufficiente = 0

    for voto in voti:
        if voto > 100 or voto < 0:
            continue
        voti_validi += 1
        if voto >= soglia:
            voti_sufficenti += 1
        
    media_sufficiente = (voti_sufficenti/voti_validi)*100
    soglia -= 5
print(media_sufficiente)