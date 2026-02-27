# LAB-1 — Uygulama 11 & 12: GitHub ve README

---

## Uygulama 11: GitHub'a Remote Ekleme ve Push

```bash
# 1. GitHub'da "web-lab-hello" adında yeni bir boş repo oluştur (README ekleme)
#    https://github.com/new adresinden oluşturabilirsin.

# 2. Remote origin ekle (kendi GitHub kullanıcı adınla değiştir)
git remote add origin https://github.com/KULLANICI_ADIN/web-lab-hello.git

# 3. Ana branch adını "main" olarak ayarla
git branch -M main

# 4. İlk push'u yap
git push -u origin main

# 5. Feature branch'i de push'la
git push origin feature/personalize-ui
```

---

## Uygulama 12: README.md Oluşturma

> Aşağıdaki `README.md` dosyasını projenin kök dizinine yerleştir.
> Dosya içeriği bu klasörde `README.md` olarak verilmiştir.

```bash
# README.md oluşturduktan sonra commit at
git add README.md
git commit -m "docs: profesyonel README.md eklendi"
git push origin main
```
