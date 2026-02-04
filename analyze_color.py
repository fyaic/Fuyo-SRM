from PIL import Image
import collections

def get_dominant_color(image_path):
    try:
        img = Image.open(image_path)
        img = img.convert("RGBA")
        pixels = img.getdata()
        
        # Filter out transparent, white, and black/grey pixels
        valid_pixels = []
        for r, g, b, a in pixels:
            if a < 128: continue # Transparent
            if r > 240 and g > 240 and b > 240: continue # White-ish
            if r < 30 and g < 30 and b < 30: continue # Black-ish
            
            valid_pixels.append((r, g, b))

        if not valid_pixels:
            return "No color found"

        counter = collections.Counter(valid_pixels)
        most_common = counter.most_common(1)[0][0]
        
        return "#{:02x}{:02x}{:02x}".format(most_common[0], most_common[1], most_common[2])
        
    except Exception as e:
        return str(e)

print(get_dominant_color(r"c:\Tommy的AI长期记忆\供应商关系管理系统\ddd-logo-en.png"))
