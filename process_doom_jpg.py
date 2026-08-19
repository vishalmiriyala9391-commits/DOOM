from PIL import Image
import shutil

src_path = "DOOM.JPG"
shutil.copyfile(src_path, "public/doom.jpg")
shutil.copyfile(src_path, "public/assets/doom.jpg")
shutil.copyfile(src_path, "public/assets/doctor_doom_hero.jpg")
shutil.copyfile(src_path, "src/assets/doom.jpg")

img = Image.open(src_path)
w, h = img.size
print(f"Original DOOM.JPG dimensions: {w} x {h}")

# Crop avatar focusing on the face mask and hood
head_box = (int(w * 0.35), int(h * 0.05), int(w * 0.65), int(h * 0.40))
avatar = img.crop(head_box)
avatar.save("public/assets/doom_avatar.jpg", quality=98)
avatar.save("public/assets/doctor_doom_avatar.jpg", quality=98)
print(f"High-res avatar cropped and saved: {avatar.size}")
