from PIL import Image
import os

img_path = "public/doomedic_master_design.jpg"
img = Image.open(img_path)
width, height = img.size
print(f"Master Image Dimensions: {width} x {height}")

os.makedirs("public/assets", exist_ok=True)

# Helper function to crop using fractional coordinates (left, top, right, bottom)
def crop_box(l_frac, t_frac, r_frac, b_frac, filename):
    box = (int(l_frac * width), int(t_frac * height), int(r_frac * width), int(b_frac * height))
    cropped = img.crop(box)
    cropped.save(f"public/assets/{filename}", quality=95)
    print(f"Saved: public/assets/{filename} -> {cropped.size}")

# 1. Screen 1: Hero
crop_box(0.003, 0.003, 0.380, 0.370, "screen_1_hero.jpg")

# 2. Screen 2: AI Health Assistant
crop_box(0.382, 0.003, 0.706, 0.370, "screen_2_assistant.jpg")

# 3. Screen 3: User Dashboard
crop_box(0.730, 0.003, 0.995, 0.405, "screen_3_dashboard.jpg")

# 4. Screen 4: Health Assessment
crop_box(0.003, 0.376, 0.322, 0.645, "screen_4_assessment.jpg")

# 5. Screen 5: Financial Matcher
crop_box(0.324, 0.376, 0.605, 0.645, "screen_5_financial.jpg")

# 6. Screen 6: Healthcare Facility Finder
crop_box(0.607, 0.376, 0.988, 0.645, "screen_6_facility.jpg")

# 7. Screen 7: Application Tracking
crop_box(0.003, 0.650, 0.316, 0.965, "screen_7_tracking.jpg")

# 8. Screen 8: Document Analyzer
crop_box(0.318, 0.650, 0.565, 0.965, "screen_8_analyzer.jpg")

# 9. Screen 9: Admin Dashboard
crop_box(0.568, 0.650, 0.830, 0.965, "screen_9_admin.jpg")

# 10. Screen 10: Mobile App
crop_box(0.850, 0.655, 0.985, 0.968, "screen_10_mobile.jpg")

# Specific Sub-Assets:
# Doctor Doom Hero Character in Screen 1
crop_box(0.145, 0.038, 0.315, 0.285, "doctor_doom_hero.png")

# Doctor Doom Circular Avatar in Screen 2
crop_box(0.628, 0.055, 0.698, 0.165, "doctor_doom_avatar.png")

# Hospital Facility Photo in Screen 6
crop_box(0.875, 0.440, 0.968, 0.510, "hospital_facility.png")

# Income Certificate in Screen 8
crop_box(0.388, 0.705, 0.462, 0.880, "income_certificate.png")

# DOOMEDIC Crest Logo in Screen 1
crop_box(0.010, 0.012, 0.027, 0.038, "crest_logo.png")

# Radar Scanner in Screen 5
crop_box(0.405, 0.435, 0.490, 0.580, "radar_scanner.png")

print("All asset crops successfully created!")
