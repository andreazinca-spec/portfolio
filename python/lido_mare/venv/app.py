from flask import Flask, render_template
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
# Configurazione database SQLite
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///lido.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Modello del Database
class Ombrellone(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    numero = db.Column(db.Integer, unique=True, nullable=False)
    fila = db.Column(db.String(10), nullable=False)
    occupato = db.Column(db.Boolean, default=False)

@app.route('/struttura')
def struttura():
    return render_template('struttura.html')


# Sostituisci le rotte precedenti con queste:

@app.route('/')
def home():
    # Questa sarà la pagina "Chi Siamo / Dove Siamo"
    return render_template('home.html')

@app.route('/prenota')
def prenota():
    # Questa sarà la pagina con la mappa degli ombrelloni
    ombrelloni = Ombrellone.query.order_by(Ombrellone.numero).all()
    return render_template('index.html', ombrelloni=ombrelloni)

    
# Rotta principale
@app.route('/')
def index():
    # Recuperiamo tutti gli ombrelloni dal database
    ombrelloni = Ombrellone.query.order_by(Ombrellone.numero).all()
    return render_template('index.html', ombrelloni=ombrelloni)

from flask import request, redirect, url_for

@app.route('/prenota_ombrellone/<int:id>', methods=['POST'])
def prenota_ombrellone(id):
    # 1. Cerchiamo l'ombrellone nel database usando l'ID
    ombrellone = Ombrellone.query.get_or_404(id)
    
    # 2. Prendiamo il nome scritto dall'utente nel modulo
    nome_cliente = request.form.get('nome')
    
    if nome_cliente:
        # 3. Aggiorniamo l'ombrellone
        ombrellone.occupato = True
        # Se hai un campo 'nome_cliente' nel database, puoi salvarlo così:
        # ombrellone.cliente = nome_cliente 
        
        # 4. Salviamo le modifiche nel database
        db.session.commit()
    
    # 5. Torniamo alla pagina della spiaggia per vedere l'ombrellone diventato rosso
    return redirect(url_for('prenota')) # Sostituisci 'prenota' con il nome della tua funzione della mappa


if __name__ == '__main__':
    with app.app_context():
        db.create_all() # Crea il file del database
        # Popolamento iniziale se il DB è vuoto
        if not Ombrellone.query.first():
            # Il range deve arrivare a 226 + 1 = 227
            for i in range(1, 227):
                if i <= 21:
                    f = "A"
                elif i <= 54:
                    f = "B"
                elif i <= 87:
                    f = "C"
                elif i <= 120:
                    f = "D"
                elif i <= 153:
                    f = "E"
                elif i <= 186:
                    f = "F"
                elif i <= 206:
                    f = "G"
                else:
                    f = "H"
                nuovo = Ombrellone(numero=i, fila=f)
                # aggiungi 'nuovo' al tuo database o lista
            db.session.commit()
    app.run(debug=True, host='127.0.0.1', port=5000)

