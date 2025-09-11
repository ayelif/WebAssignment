# Web Geliştirme Ödevi: Frontend (React + TypeScript)

Bu proje, React ve TypeScript kullanarak basit bir web uygulaması oluşturmayı amaçlayan bir web geliştirme ödevinin frontend (ön yüz) kısmını içermektedir. Temel hedef, kullanıcıların ve gönderilerin listesini görüntülemek, bu listeler üzerinde CRUD (Create, Read, Update, Delete) işlemleri yapmak ve listeler arasındaki ilişkileri göstermektir.

## Projede Kullanılan Teknolojiler

*   **Frontend:**
    *   [React](https://reactjs.org/): Kullanıcı arayüzleri oluşturmak için kullanılan JavaScript kütüphanesi.
    *   [TypeScript](https://www.typescriptlang.org/): Geliştirilmiş tip güvenliği sağlayan JavaScript süper kümesi.
    *   [Vite](https://vitejs.dev/): Hızlı geliştirme deneyimi sunan yeni nesil bir frontend derleme aracı.
    *   [ESLint](https://eslint.org/): Kod kalitesini ve stilini korumak için kullanılan linting aracı.

## Özellikler

Bu frontend uygulaması aşağıdaki ana özellikleri sunar:

*   **Anasayfa:** Kullanıcı ve Gönderi listelerine yönlendiren basit bir navigasyon sayfası.
*   **Kullanıcı Listesi:**
    *   `https://jsonplaceholder.typicode.com/users` adresinden kullanıcı verilerini çeker.
    *   Kullanıcıların `id`, `name`, `username` ve `email` bilgilerini görüntüler.
    *   Yeni kullanıcı ekleme formu.
    *   Mevcut kullanıcı bilgilerini düzenleme (Ad, Kullanıcı Adı, Email).
    *   Kullanıcıları listeden silme.
*   **Gönderi Listesi:**
    *   `https://jsonplaceholder.typicode.com/posts` adresinden gönderi verilerini çeker.
    *   Gönderilerin `userId`, `id` ve `title` bilgilerini görüntüler.
    *   Gönderi `userId` üzerinden ilgili kullanıcıya bağlantı kurar.
    *   Yeni gönderi ekleme formu (Kullanıcı seçimi ile).
    *   Mevcut gönderi bilgilerini düzenleme (Kullanıcı ve Başlık).
    *   Gönderileri listeden silme.
*   **Temel UI/UX ve Styling:**
    *   Okunabilirliği ve kullanıcı deneyimini artıran basit ve temiz bir arayüz.
    *   Duyarlı tasarım (`@media` sorguları ile mobil uyumluluk).
    *   Koyu mod desteği (`@media (prefers-color-scheme: dark)`).
*   **Kod Kalitesi:** ESLint kurallarına uyulmuştur ve linting hatası içermemektedir.

## Kurulum ve Çalıştırma

Projeyi yerel makinenizde kurmak ve çalıştırmak için aşağıdaki adımları izleyin:

1.  **Depoyu Klonlayın:**
    ```bash
    git clone [SENİN_GİTHUB_DEPO_LİNKİN]
    cd [proje-adi] # Klonladığınız dizinin adı
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    # veya
    yarn install
    ```

3.  **Geliştirme Sunucusunu Başlatın:**
    ```bash
    npm run dev
    # veya
    yarn dev
    ```
    Uygulama genellikle `http://localhost:5173` adresinde veya konsolda belirtilen başka bir adreste çalışacaktır.

4.  **Üretim İçin Build Alın (İsteğe Bağlı):**
    ```bash
    npm run build
    # veya
    yarn build
    ```
    Bu komut, uygulamanın statik dosyalarını `dist` klasörüne derleyecektir.

## Proje Yapısı
*   `src/components/`: Anasayfa, Kullanıcı Listesi ve Gönderi Listesi gibi ana bileşenleri içerir.
*   `src/components/ListStyles.css`: Kullanıcı ve Gönderi listeleri için ortak stil tanımlarını barındırır.
*   `src/App.tsx`: React Router ile sayfa yönlendirmelerini yönetir.
*   `src/main.tsx`: Uygulamanın giriş noktasıdır.
*   `src/index.css`: Global stilleri ve tema ayarlarını içerir.
