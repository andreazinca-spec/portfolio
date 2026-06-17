# Script per popolare il database secondo la foto di Google Earth
from app import db, Ombrellone, app

with app.app_context():
    # Puliamo la vecchia spiaggia se necessario
    db.session.query(Ombrellone).delete()
    
    # Configuriamo le file (nella foto se ne vedono circa 12 totali di larghezza)
    numero_file = 12 
    ombrelloni_per_fila = 15 # Media tra sopra e sotto

    for f in range(1, numero_file + 1):
        for n in range(1, ombrelloni_per_fila + 1):
            nuovo = Ombrellone(
                fila=f,
                numero=n,
                occupato=False
            )
            db.session.add(nuovo)
    
    db.session.commit()
    print("Mappa reale generata con successo!")