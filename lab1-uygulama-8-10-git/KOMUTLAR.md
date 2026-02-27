# LAB-1 — Uygulama 8, 9 & 10: Git İş Akışı

---

## Uygulama 8: Git Reposuna Çevirme ve İlk Commit

```bash
# 1. Proje dizinine git
cd web-lab-hello

# 2. Git reposunu başlat
git init

# 3. .gitignore dosyasını kontrol et (Vite zaten oluşturdu, ama .env ekleyelim)
# Aşağıdaki satırları .gitignore'a ekle:
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
echo ".env.*.local" >> .gitignore

# 4. Tüm dosyaları staging area'ya ekle
git add .

# 5. İlk commit'i at (Conventional Commits formatında)
git commit -m "chore: vite react-ts projesi oluşturuldu"
```

---

## Uygulama 9: Feature Branch Oluşturma ve Kişiselleştirme

```bash
# 1. Yeni bir feature branch oluştur ve geç
git checkout -b feature/personalize-ui

# 2. src/App.tsx dosyasını düzenle — hobi ve bölüm bilgilerini ekle
# (Düzenlenmiş dosya aşağıda verilmiştir)

# 3. Değişiklikleri stage'le
git add src/App.tsx

# 4. İlk feature commit'i at
git commit -m "feat: kişisel hobi ve bölüm bilgileri eklendi"
```

---

## Uygulama 10: Stil Güncellemesi ve İkinci Commit

```bash
# 1. src/App.css dosyasını düzenle — stil güncellemeleri yap
# (Düzenlenmiş dosya aşağıda verilmiştir)

# 2. Değişiklikleri stage'le
git add src/App.css

# 3. Stil commit'i at
git commit -m "style: bilgi kartı stilleri güncellendi"

# 4. Commit geçmişini kontrol et
git log --oneline
# Çıktı örneği:
# abc1234 style: bilgi kartı stilleri güncellendi
# def5678 feat: kişisel hobi ve bölüm bilgileri eklendi
# 789abcd chore: vite react-ts projesi oluşturuldu

# 5. main branch'e geri dön ve birleştir
git checkout main
git merge feature/personalize-ui
```
