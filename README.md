# Renk Keşifçisi 🎨
> Tasarımcılar ve geliştiriciler için anında renk ilhamı ve uyumlu paletler.

[![Live Demo](https://img.shields.io/badge/Canlı%20Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify)](https://renk-kesifcisi.netlify.app)
[![Lisans](https://img.shields.io/badge/Lisans-MIT-blue.svg?style=for-the-badge)](LICENSE)

## ✨ Özellikler

- **Anlık Renk Üretimi** — `Space` tuşuna basarak veya butona tıklayarak rastgele renkler keşfedin.
- **Çoklu Format Desteği** — HEX, RGB ve HSL değerlerini tek tıkla kopyalayın.
- **Akıllı Palet Motoru** — Seçilen rengen **Komplementer**, **Analog** ve **Triadic** harmonilerini otomatik hesaplar.
- **Renk Küveti (Geçmiş)** — Beğendiğiniz renkler `localStorage` ile tarayıcıda güvenle saklanır, sayfa yenilense bile kaybolmaz.
- **Sade ve Hızlı** — Bağımlılık yok, sadece tarayıcı yeteneği.

## 🛠 Teknolojiler

| Katman | Teknoloji |
| :--- | :--- |
| **Yapı** | HTML5 (Semantik) |
| **Stil** | CSS3 (Custom Properties, Flexbox/Grid, Modern Reset) |
| **Mantık** | **Saf JavaScript (ES6+)** — Modüler yapı, build araçları yok. |

## 🚀 Kurulum ve Çalıştırma

Proje derleme veya bağımlılık kurma gerektirmez.

```bash
# 1. Depoyu klonlayın
git clone https://github.com/kullanici-adi/renk-kesifcisi.git

# 2. Klasöre girin
cd renk-kesifcisi

# 3. index.html dosyasını tarayıcınızda açın
# (VS Code "Live Server" eklentisi ile veya çift tıklayarak)
```

## 📂 Proje Yapısı

```text
renk-kesifcisi/
├── index.html        # Ana yapı ve erişilebilirlik (a11y) odaklı markup
├── style.css         # Tema değişkenleri, responsive tasarım, animasyonlar
├── app.js            # Renk matematiği, state yönetimi, DOM etkileşimleri
└── README.md         # Bu dosya
```

## 🎯 Kullanım Senaryoları

- **UI Tasarımı:** Buton, kart ve arka plan için anında uyumlu tonlar bulmak.
- **Prototipleme:** Figma/Sketch'e aktarmadan önce renk kombinasyonlarını tarayıcıda test etmek.
- **Öğrenme:** Renk teorisi (HSL silindiri, harmoniler) pratiği yapmak.

## 🤝 Katkıda Bulunma

Katkılarınızı memnuniyetle karşılarız! Lütfen önce bir **Issue** açarak neyi değiştirmek istediğinizi tartışalım.

1. Fork yapın
2. Yeni branch oluşturun (`git checkout -b ozellik/yeni-palet-turu`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Tetradic palet eklendi'`)
4. Pushlayın (`git push origin ozellik/yeni-palet-turu`)
5. **Pull Request** açın

## 📄 Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Detaylar için [`LICENSE`](LICENSE) dosyasına bakın.

---

<p align="center">
  <sub>✨ <a href="https://github.com/kullanici-adi/renk-kesifcisi">GitHub</a> · 🐛 <a href="https://github.com/kullanici-adi/renk-kesifcisi/issues">Hata Bildir</a> · 💡 <a href="https://github.com/kullanici-adi/renk-kesifcisi/issues">Öneri Sun</a></sub>
</p>
