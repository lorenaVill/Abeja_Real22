from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.database import get_db
from app.middleware.auth import admin_required, cliente_or_admin_required

productos_bp = Blueprint('productos', __name__)

@productos_bp.route('/', methods=['POST'])
#@jwt_required()
#@admin_required
def crear_producto():
    try:
        data = request.get_json()
        nombre = data.get('nombre')
        descripcion = data.get('descripcion')
        precio = data.get('precio')
        stock = data.get('stock', 0)
        
        if not nombre or not precio:
            return jsonify({'error': 'Nombre y precio son requeridos'}), 400
        
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute(
                "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (%s, %s, %s, %s)",
                (nombre, descripcion, precio, stock)
            )
            db.commit()
            producto_id = cursor.lastrowid
        
        return jsonify({
            'message': 'Producto registrado exitosamente',
            'producto_id': producto_id
        }), 201
        
    except Exception as e:
        db.rollback()
        return jsonify({'error': str(e)}), 500

@productos_bp.route('/', methods=['GET'])
#@jwt_required()
#@cliente_or_admin_required
def obtener_productos():
    try:
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute(
                "SELECT id, nombre, descripcion, precio, stock, imagen_url FROM productos ORDER BY nombre"
            )
            productos = cursor.fetchall()
        
        # Convertir decimal a float para JSON
        for producto in productos:
            producto['precio'] = float(producto['precio'])
        
        return jsonify({'productos': productos}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500