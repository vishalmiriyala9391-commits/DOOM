from PIL import Image

img = Image.open("public/doom.png")
w, h = img.size
print(f"doom.png dimensions: {w} x {h}")

# The head is centered roughly at x = 40% to 60%, y = 8% to 32%
head_box = (int(w * 0.38), int(h * 0.08), int(w * 0.65), int(h * 0.34))
avatar_img = img.crop(head_box)
avatar_img.save("public/assets/doom_avatar.png")
avatar_img.save("public/assets/doctor_doom_avatar.png")
print(f"doom_avatar.png saved: {avatar_img.size}")
