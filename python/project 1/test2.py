from flask import Flask, render_template, request, abort, Response
from datetime import datetime 

app = Flask(__name__)


# PRIMO ESEMPIO: La Home Page (testo semplice)
@app.route('/')
def home():
    return f"<h1>Benvenuto!</h1><p>Vai a <a href='/html'>questa pagina</a> per vedere l'esempio HTML. <br> Vai a <a href='/chiedi-nome'>questa pagina</a> per farti dire ciao</p>" 

# SECONDO ESEMPIO: Pagina che carica il file HTML
@app.route('/html')
def pagina_html():
    ora = datetime.now().strftime("%H:%M:%S")
    return render_template("index.html", ora_attuale=ora)
    # Carica il file index.html dalla cartella templates


@app.route('/chiedi-nome', methods=['GET', 'POST'])
def chiedi_nome():
    nome = None
    
    if request.method == 'POST':
        # Python "pesca" il valore inserito nella casella 'nome_utente'
        nome = request.form.get('nome_utente')
    if nome:
            # Salviamo il nome in un file che non è nei templates
            with open("nomi_segreti.txt", "a") as f:
                f.write(nome + "\n")

    return render_template('input.html', nome=nome), f"Vedi chi ha fatto accesso prima di te a href='/admin/<password>'>qui</a>! "


# QUESTA È LA PAGINA SOLO PER L'ADMIN
@app.route('/admin', methods=['GET', 'POST'])
def area_privata():
    # 1. DEFINIAMO LA PASSWORD (puoi cambiarla qui)
    PASSWORD_CORRETTA = "ciao"
    nome_file = "nomi_segreti.txt"

    # 2. GESTIONE DELLE AZIONI (Login o Cancellazione)
    if request.method == 'POST':
        azione = request.form.get('azione')
        psw_inserita = request.form.get('password_admin')

        # Controllo se la password è giusta
        if psw_inserita == PASSWORD_CORRETTA:
            
            # AZIONE: CANCELLA TUTTO
            if azione == "cancella":
                with open(nome_file, "w") as f:
                    f.write("") # Sovrascrive il file con il vuoto
                return "<h1>Lista svuotata con successo!</h1><a href='/admin'>Torna all'area Admin</a>"

            # AZIONE: VEDI LISTA (Login successo)
            try:
                with open(nome_file, "r") as f:
                    nomi = f.readlines()
                
                # Puliamo i nomi e creiamo la lista HTML
                elenco = "".join([f"<li>{n.strip()}</li>" for n in nomi if n.strip()])
                
                if not elenco:
                    elenco = "<li>Nessun nome presente.</li>"

                return f"""
                    <div style="font-family: sans-serif; padding: 20px;">
                        <h1>Pannello Amministratore</h1>
                        <p>Ecco la lista degli accessi:</p>
                        <ul style="background: #f4f4f4; padding: 20px; border-radius: 10px;">
                            {elenco}
                        </ul>
                        <br>
                        <form method="POST" onsubmit="return confirm('Sei sicuro di voler cancellare tutto?');">
                            <input type="hidden" name="password_admin" value="{psw_inserita}">
                            <input type="hidden" name="azione" value="cancella">
                            <button type="submit" style="background: red; color: white; padding: 10px; border: none; border-radius: 5px; cursor: pointer;">
                                🗑️ Svuota Lista Nomi
                            </button>
                        </form>
                        <br>
                        <a href="/chiedi-nome">⬅ Esci e torna al modulo</a>
                    </div>
                """
            except FileNotFoundError:
                return "<h1>Errore:</h1><p>Il file dei nomi non esiste ancora.</p><a href='/admin'>Indietro</a>"
        
        else:
            # Se la password è sbagliata
            return "<h1>Password Sbagliata!</h1><a href='/admin'>Riprova</a>"

    # 3. MOSTRA IL MODULO DI LOGIN (Se la richiesta è GET)
    return '''
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <form method="POST" style="display: inline-block; padding: 20px; border: 1px solid #ccc; border-radius: 10px;">
                <h2>Area Riservata Admin</h2>
                <p>Inserisci la password per vedere la lista:</p>
                <input type="password" name="password_admin" placeholder="Password" required 
                       style="padding: 10px; border-radius: 5px; border: 1px solid #ddd;">
                <br><br>
                <button type="submit" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Entra
                </button>
            </form>
        </div>
    '''

# if __name__ == '__main__':
#     app.run(debug=True, host='127.0.0.1', port=5002)