# LAB-2 — Uygulama 8: Git İş Akışı (Semantic Portfolio)

---

## Adım 1: Yeni Feature Branch Oluşturma

```bash
# Proje dizininde olduğundan emin ol
cd web-lab-hello

# main branch'te olduğundan emin ol
git checkout main

# Yeni feature branch oluştur ve geç
git checkout -b feature/semantic-portfolio
```

---

## Adım 2: Dosyaları Güncelleme

> `src/App.tsx` ve `src/App.css` dosyalarını bu klasördeki
> (`lab2-uygulama-5-6-portfolio-css`) son halleriyle değiştir.

---

## Adım 3: Semantik İskelet Commit'i

```bash
git add src/App.tsx
git commit -m "feat: semantik HTML5 iskelet ve erişilebilirlik eklendi"
```

---

## Adım 4: CSS Commit'i

```bash
git add src/App.css
git commit -m "style: portfolio CSS stilleri, reset ve erişilebilirlik stilleri eklendi"
```

---

## Adım 5: Form Erişilebilirlik Commit'i

```bash
git add .
git commit -m "feat: erişilebilir iletişim formu (ARIA, label, validasyon) eklendi"
```

---

## Adım 6: Commit Geçmişini Kontrol Et

```bash
git log --oneline
# Çıktı örneği:
# aaa1111 feat: erişilebilir iletişim formu (ARIA, label, validasyon) eklendi
# bbb2222 style: portfolio CSS stilleri, reset ve erişilebilirlik stilleri eklendi
# ccc3333 feat: semantik HTML5 iskelet ve erişilebilirlik eklendi
# ddd4444 docs: profesyonel README.md eklendi
# eee5555 style: bilgi kartı stilleri güncellendi
# fff6666 feat: kişisel hobi ve bölüm bilgileri eklendi
# 0001234 chore: vite react-ts projesi oluşturuldu
```

---

## Adım 7: Main Branch'e Birleştirme ve Push

```bash
# main'e dön
git checkout main

# feature branch'i birleştir
git merge feature/semantic-portfolio

# GitHub'a push et
git push origin main
git push origin feature/semantic-portfolio
```
