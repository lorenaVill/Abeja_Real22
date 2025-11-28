from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity, jwt_required
from app.database import get_db
from app.middleware.auth import admin_required, cliente_or_admin_required

clientes_bp = Blueprint('clientes', __name__)

@clientes_bp.route('/', methods=['POST'])
#@jwt_required()
#@admin_required
def crear_cliente():
    db = None
    try:

        current_user = get_jwt_identity()
        print(f"✅ USUARIO AUTENTICADO: {current_user}")
        print(f"✅ ROL DEL USUARIO: {current_user.get('rol')}")

        data = request.get_json()


        print("=" * 50)
        print("🎯 DATOS RECIBIDOS EN BACKEND:")
        print("=" * 50)
        print(f"📦 Data cruda: {data}")
        print(f"📦 Tipo de data: {type(data)}")
        print("--- Campos individuales ---")
        print(f"🔸 nombre: '{data.get('nombre')}' (tipo: {type(data.get('nombre'))})")
        print(f"🔸 email: '{data.get('email')}' (tipo: {type(data.get('email'))})")
        print(f"🔸 telefono: '{data.get('telefono')}' (tipo: {type(data.get('telefono'))})")
        print(f"🔸 direccion: '{data.get('direccion')}' (tipo: {type(data.get('direccion'))})")
        print("=" * 50)

        nombre = data.get('nombre')
        email = data.get('email')
        telefono = data.get('telefono')
        direccion = data.get('direccion')
        
        if not nombre:
            print("ERROR: Nombre es requerido pero está vacío")
            return jsonify({'error': 'El nombre es requerido'}), 400
        
        print("Validación exitosa, procediendo a insertar en la base de datos")
        
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute(
                "INSERT INTO clientes (nombre, email, telefono, direccion) VALUES (%s, %s, %s, %s)",
                (nombre, email, telefono, direccion)
            )
            db.commit()
            cliente_id = cursor.lastrowid

            print(f"Cliente insertado con ID: {cliente_id}")
        
        return jsonify({
            'message': 'Cliente registrado exitosamente',
            'cliente_id': cliente_id
        }), 201
        
    except Exception as e:

        print(f" EXCEPCIÓN: {str(e)}")
        import traceback
        print(f" TRACEBACK: {traceback.format_exc()}")

        db.rollback()
        return jsonify({'error': str(e)}), 500

@clientes_bp.route('/', methods=['GET'])
#@jwt_required()
#@cliente_or_admin_required
def obtener_clientes():
    try:
        # = get_jwt_identity()
        #print(f"Usuario haciendo peticion: {current_user}")
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT id, nombre, email, telefono, direccion, creado_en FROM clientes ORDER BY creado_en DESC"
            )
            clientes = cursor.fetchall()
        
        print(f"Clientes encontrados: {len(clientes)}")
        return jsonify({'clientes': clientes}), 200
        
    except Exception as e:
        print(f"Error al obtener clientes: {e}")
        return jsonify({'error': str(e)}), 500