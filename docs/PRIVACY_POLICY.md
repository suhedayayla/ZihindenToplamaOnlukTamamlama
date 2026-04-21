# Gizlilik Politikası — Zihinden Toplama

**Yürürlük Tarihi:** 21 Nisan 2026  
**Geliştirici:** RoboYaKids  
**İletişim:** bilgi@roboyakids.com.tr

---

## 1. Toplanan Veriler

Bu uygulama, kullanıcılarından **hiçbir kişisel veri toplamaz**.

- ❌ Ad, soyad, e-posta adresi toplanmaz  
- ❌ Konum verisi toplanmaz  
- ❌ Cihaz kimliği (IMEI, IDFA vb.) toplanmaz  
- ❌ Kullanım istatistikleri üçüncü taraflarla paylaşılmaz  
- ❌ Reklam SDK'sı kullanılmaz  
- ❌ Analitik veya crash reporting servisi entegre edilmemiştir  

---

## 2. Çocukların Gizliliği (COPPA / KVKK)

Bu uygulama 13 yaşın altındaki çocuklar dahil tüm yaş gruplarına yöneliktir.  
**13 Yaş Altı Çocuklardan Bilerek Hiçbir Veri Toplanmamaktadır.**

Bu politika, ABD'deki COPPA (Children's Online Privacy Protection Act)  
ve Türkiye'deki KVKK (Kişisel Verilerin Korunması Kanunu) ile tam uyumludur.

---

## 3. Üçüncü Taraf Hizmetler

Uygulama herhangi bir üçüncü taraf SDK, analitik aracı veya reklam ağı içermemektedir.

---

## 4. Çevrimdışı Kullanım

Uygulama tamamen **çevrimdışı (offline)** çalışır. İnternet bağlantısı gerekmez ve ağ üzerinden veri aktarımı yapılmaz.

---

## 5. Değişiklikler

Bu gizlilik politikasında yapılacak değişiklikler bu sayfada yayımlanacaktır.  
Güncel politikayı kontrol etmeniz tavsiye edilir.

---

## 6. İletişim

Gizlilikle ilgili sorularınız için:  
📧 bilgi@roboyakids.com.tr

---

## Gerekli Icon ve Splash Screen Boyutları

### 📱 Uygulama İkonu (`assets/icon.png`)
| Platform     | Boyut          | Notlar                                    |
|-------------|----------------|-------------------------------------------|
| iOS         | 1024 × 1024 px | App Store'a yüklenecek ana ikon           |
| Android     | 1024 × 1024 px | Google Play Store ve kaynak ikon boyutu   |
| Expo (genel)| 1024 × 1024 px | `app.json > expo.icon` için kullanılır    |

### 🖼️ Splash Screen (`assets/splash-icon.png`)
| Öneri       | Boyut          | Notlar                                    |
|-------------|----------------|-------------------------------------------|
| Standart    | 2048 × 2048 px | Tüm cihazlarda güvenli alanı doldurur    |
| Format      | PNG            | Şeffaf arka plan desteklenir              |
| Arka Plan   | `#FFFFFF`      | `app.json > splash.backgroundColor`       |

### 🤖 Android Adaptive Icon (`assets/adaptive-icon.png`)
| Alan        | Boyut          | Notlar                                    |
|-------------|----------------|-------------------------------------------|
| Foreground  | 1024 × 1024 px | Merkeze %66 güvenli alan içine yerleştirin|
| Background  | `#FFFFFF`      | `app.json > android.adaptiveIcon`         |

### 🌐 Web Favicon (`assets/favicon.png`)
| Boyut       | Format         |
|-------------|----------------|
| 48 × 48 px  | PNG            |
