import pymysql
from flask import g
import os

def get_db():
    if 'db' not in g:
        g.db = pymysql.connect(
            host=os.getenv('MYSQL_HOST', 'localhost'),
            user=os.getenv('MYSQL_USER', 'root'),
            password=os.getenv('MYSQL_PASSWORD', ''),
            database=os.getenv('MYSQL_DB', 'abeja_real'),
            port=int(os.getenv('MYSQL_PORT', 3306)),
            charset='utf8mb4',
            cursorclass=pymysql.cursors.DictCursor
        )
    return g.db

def close_db(e=None):
    db = g.pop('db', None)
    if db is not None:
        db.close()

def init_db(app):
    # Registrar función para cerrar la conexión al final del request
    app.teardown_appcontext(close_db)
    
    # Probar la conexión
    try:
        with app.app_context():
            db = get_db()
            with db.cursor() as cursor:
                cursor.execute("SELECT 1")
            print("✅ Conexión a MySQL establecida correctamente")
    except Exception as e:
        print(f"❌ Error conectando a MySQL: {e}")
        raise e