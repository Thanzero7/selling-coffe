from flask import Flask, render_template, request, jsonify, redirect, url_for
from flask_qrcode import QRcode
import json
import os
from datetime import datetime
from database import db, Product, Farmer, Subscription, Order
from qr_generator import generate_qr_code

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///nusantara.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['UPLOAD_FOLDER'] = 'static/uploads'

# Initialize extensions
db.init_app(app)
qrcode = QRcode(app)

# Create database tables
with app.app_context():
    db.create_all()

# Sample data insertion (for development)
@app.before_first_request
def insert_sample_data():
    if not Product.query.first():
        # Insert sample products
        products = [
            Product(
                name="Gayo Honey Process",
                origin="Aceh",
                process="Honey",
                flavor_profile="Fruity,Sweet",
                roast_level="Medium",
                price=95000,
                description="Kopi dengan proses honey dari dataran tinggi Gayo menawarkan keseimbangan sempurna antara rasa buah tropis yang manis dan keasaman yang cerah.",
                farmer_id=1,
                image_path="products/gayo-honey.jpg"
            ),
            Product(
                name="Flores Bajawa Washed",
                origin="Flores",
                process="Washed",
                flavor_profile="Floral,Tea-like",
                roast_level="Light",
                price=105000,
                description="Kopi Flores Bajawa dengan proses washed memiliki karakteristik rasa floral dan clean cup yang khas.",
                farmer_id=2,
                image_path="products/flores-bajawa.jpg"
            )
        ]
        
        # Insert sample farmers
        farmers = [
            Farmer(
                name="Pak Darman",
                location="Aceh Gayo",
                story="Petani kopi turun temurun di lereng Gunung Gayo. Bergabung dengan koperasi sejak 2010.",
                image_path="farmers/gayo-farmer.jpg"
            ),
            Farmer(
                name="Ibu Maria",
                location="Flores Bajawa",
                story="Pemimpin kelompok tani perempuan di Bajawa yang fokus pada peningkatan kualitas kopi melalui proses washed.",
                image_path="farmers/flores-farmer.jpg"
            )
        ]
        
        # Insert sample subscriptions
        subscriptions = [
            Subscription(
                name="Explorer Box",
                description="1 kantong kopi specialty berbeda setiap bulan",
                price=100000,
                frequency="monthly",
                savings=0
            ),
            Subscription(
                name="Aficionado Box",
                description="2 kantong kopi specialty berbeda setiap bulan",
                price=190000,
                frequency="monthly",
                savings=10000
            )
        ]
        
        db.session.add_all(farmers)
        db.session.add_all(products)
        db.session.add_all(subscriptions)
        db.session.commit()

# Routes
@app.route('/')
def home():
    featured_products = Product.query.limit(3).all()
    return render_template('index.html', products=featured_products)

@app.route('/products')
def products():
    all_products = Product.query.all()
    origins = db.session.query(Product.origin.distinct()).all()
    processes = db.session.query(Product.process.distinct()).all()
    
    # Get all unique flavor profiles
    flavor_profiles = set()
    for product in all_products:
        for flavor in product.flavor_profile.split(','):
            flavor_profiles.add(flavor.strip())
    
    return render_template('products.html', 
                         products=all_products,
                         origins=[o[0] for o in origins],
                         processes=[p[0] for p in processes],
                         flavor_profiles=sorted(flavor_profiles))

@app.route('/product/<int:product_id>')
def product_detail(product_id):
    product = Product.query.get_or_404(product_id)
    farmer = Farmer.query.get(product.farmer_id)
    
    # Generate tasting wheel data
    tasting_notes = {
        'sweetness': 7,
        'acidity': 6,
        'body': 8,
        'flavor': 9,
        'aftertaste': 7
    }
    
    return render_template('product_detail.html', 
                         product=product, 
                         farmer=farmer,
                         tasting_notes=tasting_notes)

@app.route('/subscriptions')
def subscriptions():
    subscriptions = Subscription.query.all()
    return render_template('subscription.html', subscriptions=subscriptions)

@app.route('/story')
def story():
    farmers = Farmer.query.all()
    return render_template('story.html', farmers=farmers)

@app.route('/trace/<batch_code>')
def trace_product(batch_code):
    # In a real app, this would query the database for batch information
    # For demo, we'll use sample data
    batch_info = {
        'batch_code': batch_code,
        'roast_date': datetime.now().strftime('%d %B %Y'),
        'product_name': "Gayo Honey Process",
        'farmer': {
            'name': "Pak Darman",
            'location': "Aceh Gayo",
            'story': "Petani kopi turun temurun di lereng Gunung Gayo...",
            'image': "farmers/gayo-farmer.jpg"
        },
        'process_details': {
            'harvest_date': "15 March 2023",
            'process_method': "Honey",
            'drying_days': 21,
            'altitude': "1,200-1,400 MASL"
        },
        'cupping_notes': {
            'sweetness': 8,
            'acidity': 7,
            'body': 8,
            'flavor': "Mangga, Madu, Coklat Gelap"
        }
    }
    
    return render_template('trace.html', batch_info=batch_info)

@app.route('/api/products/filter', methods=['POST'])
def filter_products():
    data = request.json
    query = Product.query
    
    if data.get('origin'):
        query = query.filter(Product.origin == data['origin'])
    
    if data.get('process'):
        query = query.filter(Product.process == data['process'])
    
    if data.get('roast_level'):
        query = query.filter(Product.roast_level == data['roast_level'])
    
    if data.get('flavor_profile'):
        query = query.filter(Product.flavor_profile.like(f"%{data['flavor_profile']}%"))
    
    # Sorting
    sort_map = {
        'price-asc': Product.price.asc(),
        'price-desc': Product.price.desc(),
        'name-asc': Product.name.asc(),
        'name-desc': Product.name.desc()
    }
    
    if data.get('sort_by') in sort_map:
        query = query.order_by(sort_map[data['sort_by']])
    
    filtered_products = query.all()
    
    # Convert products to dict for JSON response
    products_list = []
    for product in filtered_products:
        products_list.append({
            'id': product.id,
            'name': product.name,
            'origin': product.origin,
            'price': product.price,
            'image_path': product.image_path,
            'flavor_profile': product.flavor_profile.split(',')
        })
    
    return jsonify(products_list)

@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.json
    try:
        # Create order in database
        new_order = Order(
            customer_name=data['customer_name'],
            customer_email=data['customer_email'],
            customer_phone=data['customer_phone'],
            shipping_address=data['shipping_address'],
            items=json.dumps(data['items']),
            total_amount=data['total_amount'],
            status='pending'
        )
        
        db.session.add(new_order)
        db.session.commit()
        
        # Generate QR code for the order (in a real app, this would be for each product batch)
        qr_data = f"order_id:{new_order.id}"
        qr_filename = f"order_{new_order.id}.png"
        qr_path = os.path.join(app.config['UPLOAD_FOLDER'], qr_filename)
        
        generate_qr_code(qr_data, qr_path)
        
        # In a real app, you would process payment here
        
        return jsonify({
            'success': True,
            'order_id': new_order.id,
            'qr_code': url_for('static', filename=f"uploads/{qr_filename}")
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

if __name__ == '__main__':
    app.run(debug=True)