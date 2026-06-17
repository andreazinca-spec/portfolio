utente = "   andrea rossi   "
email1 = "ANDREA.ROSSI@GMAIL.COM"
dati = "andrea,17,Roma,programmazione"

#1
print(utente.strip())  
utente = utente.title()
print(f"Nome: {utente}")

#2
email1 = email1.strip().lower()
print("@" in email1) 
print(email1.endswith(".com")) 

#3
parti = dati.split(",")
nome = parti[0]
nome = nome.capitalize()
età1 = parti[1]
città1 = parti[2]
passione = parti[3]
print(f"{nome} ha {età1} anni, viene da {città1} e ama {passione}")

# Hai ricevuto questo messaggio "grezzo" da un sistema di registrazione:
messaggio = "   BENVENUTO_NEL_SISTEMA:mario.bianchi@hotmail.it:Roma:25   "

# 1. Pulisci il messaggio dagli spazi e stampalo tutto in minuscolo
print(messaggio.strip().lower())

# 2. Il messaggio usa ":" come separatore — dividilo in una lista
#    e stampa quanti elementi contiene con questo formato:
#    "Trovati 4 campi"
parti = messaggio.split(":")
print(f"Trovati {len(parti)} campi")

# 3. Estrai ogni campo in una variabile separata:
#    intestazione, email, città, età
#    Stampa solo la parte del dominio dell'email (es. "hotmail.it")
#    💡 indizio: usa .split("@") sull'email
intestazione = parti[0]
email = parti[1]
città = parti[2]
età = parti[3]

dominio = email.split("@")[1] 
print(dominio)

# 4. Usando lo slicing, stampa:
#    - Solo le prime 3 lettere della città (es. "Rom")
#    - La città al contrario (es. "amoR")
#    - L'età come numero intero + 5  (es. 30)
#    💡 indizio per l'ultimo: int() converte una stringa in numero

print(città[:3])
print(città[::-1])
print(int(età)+5)


