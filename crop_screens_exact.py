from PIL import Image

img_path = "public/doomedic_master_design.jpg"
img = Image.open(img_path)
width, height = img.size
print(f"Master Image size: {width} x {height}")

# Let's define the exact pixel bounding boxes for all 10 screens:
# Total image is 1024 x 682

# Row 1 (Top):
# Screen 1: Hero (Top Left)
# From approx x=4, y=4 to x=388, y=254
hero_box = (4, 4, 388, 255)
img.crop(hero_box).save("public/assets/screen_1_hero.png")

# Screen 2: AI Health Assistant (Top Middle)
# From approx x=391, y=4 to x=722, y=255
assistant_box = (391, 4, 722, 255)
img.crop(assistant_box).save("public/assets/screen_2_assistant.png")

# Screen 3: User Dashboard (Top Right)
# From approx x=725, y=4 to x=1020, y=278
dashboard_box = (725, 4, 1020, 278)
img.crop(dashboard_box).save("public/assets/screen_3_dashboard.png")

# Row 2 (Middle):
# Screen 4: Health Assessment (Middle Left)
# From approx x=4, y=258 to x=334, y=442
assessment_box = (4, 258, 334, 442)
img.crop(assessment_box).save("public/assets/screen_4_assessment.png")

# Screen 5: Financial Assistance Matcher (Middle Center)
# From approx x=337, y=258 to x=622, y=442
financial_box = (337, 258, 622, 442)
img.crop(financial_box).save("public/assets/screen_5_financial.png")

# Screen 6: Healthcare Facility Finder (Middle Right)
# From approx x=625, y=258 to x=1020, y=442
facility_box = (625, 258, 1020, 442)
img.crop(facility_box).save("public/assets/screen_6_facility.png")

# Row 3 (Bottom):
# Screen 7: Application Tracking (Bottom Left)
# From approx x=4, y=445 to x=325, y=662
tracking_box = (4, 445, 325, 662)
img.crop(tracking_box).save("public/assets/screen_7_tracking.png")

# Screen 8: Document Analyzer (Bottom Middle)
# From approx x=328, y=445 to x=580, y=662
analyzer_box = (328, 445, 580, 662)
img.crop(analyzer_box).save("public/assets/screen_8_analyzer.png")

# Screen 9: Admin Dashboard (Bottom Center-Right)
# From approx x=583, y=445 to x=850, y=662
admin_box = (583, 445, 850, 662)
img.crop(admin_box).save("public/assets/screen_9_admin.png")

# Screen 10: Mobile App (Bottom Far-Right)
# From approx x=853, y=445 to x=1020, y=662
mobile_box = (853, 445, 1020, 662)
img.crop(mobile_box).save("public/assets/screen_10_mobile.png")

print("All 10 exact high-resolution screen images cropped and saved successfully!")
