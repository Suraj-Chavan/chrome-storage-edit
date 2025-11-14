#!/usr/bin/env python3
"""
Generate PNG icons for the Chrome extension.
This script creates simple placeholder icons if PIL is available.
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    import os

    def create_icon(size, output_path):
        """Create a simple icon with the specified size."""
        # Create image with green background
        img = Image.new('RGB', (size, size), color='#4CAF50')
        draw = ImageDraw.Draw(img)

        # Draw a simple database/storage icon shape
        # Ellipse for top
        ellipse_height = size // 6
        margin = size // 5
        draw.ellipse([margin, margin, size-margin, margin + ellipse_height],
                     fill='white', outline='white')

        # Cylinders
        for i in range(3):
            y_offset = margin + (i * size // 5)
            # Side rectangles
            draw.rectangle([margin, y_offset + ellipse_height//2,
                          size-margin, y_offset + size//5],
                          fill='white')
            # Bottom ellipse
            draw.ellipse([margin, y_offset + size//5 - ellipse_height//2,
                         size-margin, y_offset + size//5 + ellipse_height//2],
                         fill='white', outline='white')

        # Save the image
        img.save(output_path, 'PNG')
        print(f"Created: {output_path}")

    # Create icons directory if it doesn't exist
    os.makedirs('icons', exist_ok=True)

    # Generate icons
    create_icon(16, 'icons/icon16.png')
    create_icon(48, 'icons/icon48.png')
    create_icon(128, 'icons/icon128.png')

    print("Icons generated successfully!")

except ImportError:
    print("PIL (Pillow) is not installed.")
    print("Please install it with: pip install Pillow")
    print("Or generate icons manually using the SVG file.")
