from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.database import get_db
from app.middleware.auth import admin_required, cliente_or_admin_required

pedidos_bp = Blueprint('pedidos', __name__)

@pedidos_bp.route('/', methods=['POST'])
#@jwt_required()
#@admin_required
def crear_pedido():
    try:
        data = request.get_json()
        cliente_id = data.get('cliente_id')
        productos = data.get('productos', [])
        
        if not cliente_id or not productos:
            return jsonify({'error': 'Cliente ID y productos son requeridos'}), 400
        
        db = get_db()
        with db.cursor() as cursor:
            # Calcular total
            total = 0
            for producto in productos:
                cursor.execute(
                    "SELECT precio FROM productos WHERE id = %s", 
                    (producto['producto_id'],)
                )
                precio_producto = cursor.fetchone()
                if precio_producto:
                    total += float(precio_producto['precio']) * producto['cantidad']
            
            # Crear pedido
            cursor.execute(
                "INSERT INTO pedidos (cliente_id, total) VALUES (%s, %s)",
                (cliente_id, total)
            )
            pedido_id = cursor.lastrowid
            
            # Agregar detalles del pedido
            for producto in productos:
                cursor.execute(
                    "SELECT precio FROM productos WHERE id = %s", 
                    (producto['producto_id'],)
                )
                precio_unitario = cursor.fetchone()['precio']
                
                cursor.execute(
                    "INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES (%s, %s, %s, %s)",
                    (pedido_id, producto['producto_id'], producto['cantidad'], precio_unitario)
                )
                
                # Actualizar stock
                cursor.execute(
                    "UPDATE productos SET stock = stock - %s WHERE id = %s",
                    (producto['cantidad'], producto['producto_id'])
                )
            
            db.commit()
        
        return jsonify({
            'message': 'Pedido registrado exitosamente',
            'pedido_id': pedido_id,
            'total': total
        }), 201
        
    except Exception as e:
        db.rollback()
        return jsonify({'error': str(e)}), 500

@pedidos_bp.route('/', methods=['GET'])
#@jwt_required()
#@cliente_or_admin_required
def obtener_pedidos():
    try:
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute('''
                SELECT p.id, c.nombre as cliente_nombre, p.total, p.estado, p.fecha_pedido 
                FROM pedidos p 
                LEFT JOIN clientes c ON p.cliente_id = c.id 
                ORDER BY p.fecha_pedido DESC
            ''')
            pedidos = cursor.fetchall()
        
        # Convertir decimal a float
        for pedido in pedidos:
            pedido['total'] = float(pedido['total'])
            if pedido['fecha_pedido']:
                pedido['fecha_pedido'] = pedido['fecha_pedido'].strftime('%Y-%m-%d %H:%M:%S')
        
        return jsonify({'pedidos': pedidos}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500