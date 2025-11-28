from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt

db = SQLAlchemy()
bcrypt = Bcrypt()

class Usuario(db.Model):
    __tablename__ = 'usuarios'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    nombre = db.Column(db.String(100), nullable=False)
    rol = db.Column(db.Enum('admin', 'cliente'), default='cliente')
    creado_en = db.Column(db.TIMESTAMP, server_default=db.func.current_timestamp())
    
    def __init__(self, email, password, nombre, rol='cliente'):
        self.email = email
        self.password = bcrypt.generate_password_hash(password).decode('utf-8')
        self.nombre = nombre
        self.rol = rol
    
    def check_password(self, password):
        return bcrypt.check_password_hash(self.password, password)

class Cliente(db.Model):
    __tablename__ = 'clientes'
    
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True)
    telefono = db.Column(db.String(20))
    direccion = db.Column(db.Text)
    creado_en = db.Column(db.TIMESTAMP, server_default=db.func.current_timestamp())

class Producto(db.Model):
    __tablename__ = 'productos'
    
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    descripcion = db.Column(db.Text)
    precio = db.Column(db.Numeric(10, 2), nullable=False)
    stock = db.Column(db.Integer, default=0)
    imagen_url = db.Column(db.String(255))
    creado_en = db.Column(db.TIMESTAMP, server_default=db.func.current_timestamp())

class Pedido(db.Model):
    __tablename__ = 'pedidos'
    
    id = db.Column(db.Integer, primary_key=True)
    cliente_id = db.Column(db.Integer, db.ForeignKey('clientes.id'))
    total = db.Column(db.Numeric(10, 2), nullable=False)
    estado = db.Column(db.Enum('pendiente', 'completado', 'cancelado'), default='pendiente')
    fecha_pedido = db.Column(db.TIMESTAMP, server_default=db.func.current_timestamp())
    
    cliente = db.relationship('Cliente', backref='pedidos')

class DetallePedido(db.Model):
    __tablename__ = 'detalles_pedido'
    
    id = db.Column(db.Integer, primary_key=True)
    pedido_id = db.Column(db.Integer, db.ForeignKey('pedidos.id'))
    producto_id = db.Column(db.Integer, db.ForeignKey('productos.id'))
    cantidad = db.Column(db.Integer, nullable=False)
    precio_unitario = db.Column(db.Numeric(10, 2), nullable=False)
    
    pedido = db.relationship('Pedido', backref='detalles')
    producto = db.relationship('Producto', backref='detalles_pedido')