from PIL import Image

img = Image.open("public/assets/doctor_doom_hero.jpg")
w, h = img.size
print(f"Doctor Doom Hero Dimensions: {w} x {h}")

# Crop avatar focusing on the hooded mask/head
# Usually head is top 15% to 55% and centered horizontally
head_box = (int(w * 0.20), int(h * 0.05), int(w * 0.80), int(h * 0.65))
avatar_img = img.crop(head_box)
avatar_img.save("public/assets/doctor_doom_avatar.jpg", quality=95)
print("Avatar saved:", avatar_img.size)
