from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app.database import get_db

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        
        if not email or not password:
            return jsonify({'error': 'Email y contraseña requeridos'}), 400
        
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT id, email, password, nombre, rol FROM usuarios WHERE email = %s", 
                (email,)
            )
            usuario = cursor.fetchone()
        
        if usuario and password == usuario['password']:
            access_token = create_access_token(
                identity={
                    'id': usuario['id'],
                    'email': usuario['email'],
                    'nombre': usuario['nombre'],
                    'rol': usuario['rol']
                }
            )
            
            return jsonify({
                'message': 'Login exitoso',
                'access_token': access_token,
                'usuario': {
                    'id': usuario['id'],
                    'email': usuario['email'],
                    'nombre': usuario['nombre'],
                    'rol': usuario['rol']
                }
            }), 200
        else:
            return jsonify({'error': 'Credenciales inválidas'}), 401
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        nombre = data.get('nombre')
        rol = data.get('rol', 'cliente')
        
        if not email or not password or not nombre:
            return jsonify({'error': 'Todos los campos son requeridos'}), 400
        
        db = get_db()
        with db.cursor() as cursor:
            # Verificar si el email ya existe
            cursor.execute("SELECT id FROM usuarios WHERE email = %s", (email,))
            if cursor.fetchone():
                return jsonify({'error': 'El email ya está registrado'}), 400
            
            # Insertar nuevo usuario
            cursor.execute(
                "INSERT INTO usuarios (email, password, nombre, rol) VALUES (%s, %s, %s, %s)",
                (email, password, nombre, rol)
            )
            db.commit()
            
        return jsonify({'message': 'Usuario registrado exitosamente'}), 201
        
    except Exception as e:
        db.rollback()
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    try:
        current_user = get_jwt_identity()
        return jsonify({'usuario': current_user}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500