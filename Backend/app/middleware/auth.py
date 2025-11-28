from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt_identity

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        try:
            current_user = get_jwt_identity()
            if current_user.get('rol') != 'admin':
                return jsonify({'error': 'Se requieren permisos de administrador'}), 403
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({'error': str(e)}), 500
    return decorated_function

def cliente_or_admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        try:
            current_user = get_jwt_identity()
            if current_user.get('rol') not in ['admin', 'cliente']:
                return jsonify({'error': 'Se requieren permisos de usuario'}), 403
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({'error': str(e)}), 500
    return decorated_function