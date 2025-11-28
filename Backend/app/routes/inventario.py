from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.database import get_db
from app.middleware.auth import admin_required, cliente_or_admin_required

inventario_bp = Blueprint('inventario', __name__)

@inventario_bp.route('/actualizar-stock', methods=['POST'])
#@jwt_required()
#@admin_required
def actualizar_stock():
    try:
        data = request.get_json()
        producto_id = data.get('producto_id')
        nuevo_stock = data.get('nuevo_stock')
        
        if not producto_id or nuevo_stock is None:
            return jsonify({'error': 'Producto ID y nuevo stock son requeridos'}), 400
        
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute(
                "UPDATE productos SET stock = %s WHERE id = %s",
                (nuevo_stock, producto_id)
            )
            
            if cursor.rowcount == 0:
                return jsonify({'error': 'Producto no encontrado'}), 404
            
            db.commit()
        
        return jsonify({'message': 'Stock actualizado exitosamente'}), 200
        
    except Exception as e:
        db.rollback()
        return jsonify({'error': str(e)}), 500

@inventario_bp.route('/historial', methods=['GET'])
#@jwt_required()
#@cliente_or_admin_required
def obtener_historial():
    try:
        db = get_db()
        with db.cursor() as cursor:
            cursor.execute('''
                SELECT p.id as pedido_id, c.nombre as cliente, pr.nombre as producto, 
                       dp.cantidad, dp.precio_unitario, p.fecha_pedido
                FROM pedidos p
                JOIN detalles_pedido dp ON p.id = dp.pedido_id
                JOIN productos pr ON dp.producto_id = pr.id
                LEFT JOIN clientes c ON p.cliente_id = c.id
                ORDER BY p.fecha_pedido DESC
            ''')
            historial = cursor.fetchall()
        
        # Convertir decimal a float
        for item in historial:
            item['precio_unitario'] = float(item['precio_unitario'])
            if item['fecha_pedido']:
                item['fecha_pedido'] = item['fecha_pedido'].strftime('%Y-%m-%d %H:%M:%S')
        
        return jsonify({'historial': historial}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500