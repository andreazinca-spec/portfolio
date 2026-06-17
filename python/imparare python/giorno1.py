# Hai 3 studenti con i loro voti:
nome1, voto1 = "Luca", 7
nome2, voto2 = "Sara", 9
nome3, voto3 = "Marco", 6


# 1. Stampa una "pagella" con f-string in questo formato esatto:
print(f"{nome1} → voto:{voto1}")
print(f"{nome2} → voto:{voto2}")
print(f"{nome3} → voto:{voto3}")
# Luca    → voto: 7
# Sara    → voto: 9
# Marco   → voto: 6

# 2. Crea una lista "classe" con i tre nomi.
classe = [nome1, nome2, nome3]
classe_backup = classe.copy()
classe.append("Giulia")
print(classe)
print(classe_backup)
#    Crea "classe_backup" che sia una VERA copia indipendente (non un alias!).
#    Aggiungi "Giulia" alla lista originale.
#    Stampa entrambe: classe deve avere 4 nomi, classe_backup solo 3.

# 3. Fai lo swap tra voto1 e voto3 con la sintassi pythonica,
#    poi stampa: "Ora Luca ha 6 e Marco ha 7"  ← usando le variabili!

voto1, voto3 = voto3, voto1
print(f"Ora {nome1} ha {voto1} e {nome3} ha {voto3}")