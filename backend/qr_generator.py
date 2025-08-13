import qrcode
from io import BytesIO
import os

def generate_qr_code(data, output_path=None):
    """
    Generate a QR code from the given data
    
    Args:
        data (str): Data to encode in the QR code
        output_path (str, optional): Path to save the QR code image. If None, returns bytes
    
    Returns:
        If output_path is None, returns bytes of the QR code image
        Otherwise, saves to output_path and returns None
    """
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(data)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="#3D2C24", back_color="#F5F0E6")
    
    if output_path:
        # Ensure directory exists
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        img.save(output_path)
        return None
    else:
        img_bytes = BytesIO()
        img.save(img_bytes, format='PNG')
        return img_bytes.getvalue()