// NAME: Spotify Audio Booster
// AUTHOR: mrproiss1
// DESCRIPTION: Boost Spotify desktop audio from 0% to 1000% via the ProcessAudioBooster companion app (Windows, Linux, macOS).

(async function spotifyAudioBooster() {
    if (window.__pabInitialized) return;
    window.__pabInitialized = true;

    while (!window.Spicetify || !Spicetify.Player) {
        await new Promise((resolve) => setTimeout(resolve, 250));
    }

    const API_BASE = "http://127.0.0.1:47891";
    const LATEST_RELEASE_API = "https://api.github.com/repos/mrproiss1/ProcessAudioBooster/releases/latest";
    const FALLBACK_URLS = {
        windows: "https://github.com/mrproiss1/ProcessAudioBooster/releases/latest/download/ProcessAudioBooster-1.2.0-x64.msi",
        linux: "https://github.com/mrproiss1/ProcessAudioBooster/releases/latest/download/ProcessAudioBooster-1.2.0-linux-amd64.deb",
        macos: "https://github.com/mrproiss1/ProcessAudioBooster/releases/latest/download/ProcessAudioBooster-1.2.0-macos.pkg",
    };
    const STORAGE_MODE_KEY = "pab_replace_volume_bar";
    const STORAGE_LANG_KEY = "pab_language";

    function detectOS() {
        const ua = (navigator.userAgent || "").toLowerCase();
        const plat = (navigator.platform || "").toLowerCase();
        if (plat.includes("mac") || ua.includes("mac os")) return "macos";
        if (plat.includes("linux") || ua.includes("linux")) return "linux";
        return "windows";
    }
    const USER_OS = detectOS();

    const TRANSLATIONS = {
        en: {
            label: "English",
            title: "Audio Booster",
            connecting: "Connecting...",
            bypassed: "Bypassed",
            active: "Active",
            ready: "Ready",
            offline: "Offline",
            off: "Off",
            boostGain: "Boost Gain (0-1000)",
            enableBoost: "Enable Spotify Boost",
            notRunning: "ProcessAudioBooster (companion app) is not running.",
            notRunningSub: "Why a companion app? Spotify's DRM blocks browser JavaScript from boosting past 100%. Install this tiny free open-source app (~135 KB) to boost Spotify locally with no virtual audio cables.",
            downloadMsi: "Download Installer",
            retry: "Retry",
            downloadMsg: "Check your Downloads folder and run the installer for Audio Booster to work!",
            updateMsg: "Check your Downloads folder and run the installer to update ProcessAudioBooster!",
            updateAvailable: "Update available: v{new} (installed: v{cur})",
            downloadUpdate: "Download Update",
            spotifyVolume: "Spotify Default Volume",
            replaceBar: "Replace Spotify volume bar",
            language: "Language",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Audio Booster Options",
            muteTooltip: "Mute / Unmute",
            openSettings: "Open Audio Booster settings",
        },
        es: {
            label: "Español",
            title: "Amplificador de Audio",
            connecting: "Conectando...",
            bypassed: "En pausa",
            active: "Activo",
            ready: "Listo",
            offline: "Sin conexión",
            off: "Apag.",
            boostGain: "Ganancia (0-1000)",
            enableBoost: "Activar amplificador",
            notRunning: "ProcessAudioBooster (app de Windows) no está en ejecución.",
            notRunningSub: "Descarga e instala la app gratuita de código abierto para subir Spotify más allá del 100% sin cables virtuales.",
            downloadMsi: "Descargar MSI",
            retry: "Reintentar",
            downloadMsg: "Revisa tu carpeta de Descargas y ejecuta el instalador MSI para que funcione.",
            updateMsg: "Revisa tu carpeta de Descargas y ejecuta el instalador MSI para actualizar.",
            updateAvailable: "Actualización disponible: v{new} (instalada: v{cur})",
            downloadUpdate: "Descargar actualización (MSI)",
            spotifyVolume: "Volumen predeterminado",
            replaceBar: "Reemplazar barra de volumen",
            language: "Idioma",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Opciones del amplificador",
            muteTooltip: "Silenciar / Activar",
            openSettings: "Abrir ajustes del amplificador",
        },
        fr: {
            label: "Français",
            title: "Amplificateur Audio",
            connecting: "Connexion...",
            bypassed: "Désactivé",
            active: "Actif",
            ready: "Prêt",
            offline: "Hors ligne",
            off: "Arrêt",
            boostGain: "Gain (0-1000)",
            enableBoost: "Activer le boost Spotify",
            notRunning: "ProcessAudioBooster (app Windows) n'est pas lancé.",
            notRunningSub: "Téléchargez l'application Windows gratuite et open-source pour dépasser 100% sans câble virtuel.",
            downloadMsi: "Télécharger MSI",
            retry: "Réessayer",
            downloadMsg: "Vérifiez votre dossier Téléchargements et lancez le fichier MSI pour l'activer !",
            updateMsg: "Vérifiez votre dossier Téléchargements et lancez le fichier MSI pour mettre à jour !",
            updateAvailable: "Mise à jour disponible : v{new} (installée : v{cur})",
            downloadUpdate: "Télécharger la mise à jour (MSI)",
            spotifyVolume: "Volume Spotify par défaut",
            replaceBar: "Remplacer la barre de volume",
            language: "Langue",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Options Audio Booster",
            muteTooltip: "Muet / Son",
            openSettings: "Ouvrir les paramètres Audio Booster",
        },
        de: {
            label: "Deutsch",
            title: "Audio Booster",
            connecting: "Verbinden...",
            bypassed: "Pausiert",
            active: "Aktiv",
            ready: "Bereit",
            offline: "Offline",
            off: "Aus",
            boostGain: "Verstärkung (0-1000)",
            enableBoost: "Spotify-Boost aktivieren",
            notRunning: "ProcessAudioBooster (Windows-App) läuft nicht.",
            notRunningSub: "Lade die kostenlose Open-Source-App herunter, um Spotify ohne virtuelle Kabel über 100% zu verstärken.",
            downloadMsi: "MSI laden",
            retry: "Erneut",
            downloadMsg: "Öffne deinen Downloads-Ordner und starte die MSI-Datei, damit Audio Booster funktioniert!",
            updateMsg: "Öffne deinen Downloads-Ordner und starte die MSI-Datei zum Aktualisieren!",
            updateAvailable: "Update verfügbar: v{new} (installiert: v{cur})",
            downloadUpdate: "Update laden (MSI)",
            spotifyVolume: "Spotify-Standardlautstärke",
            replaceBar: "Lautstärkeregler ersetzen",
            language: "Sprache",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Audio Booster Optionen",
            muteTooltip: "Stumm / Ton",
            openSettings: "Audio Booster Einstellungen öffnen",
        },
        pt: {
            label: "Português",
            title: "Amplificador de Áudio",
            connecting: "Conectando...",
            bypassed: "Desativado",
            active: "Ativo",
            ready: "Pronto",
            offline: "Offline",
            off: "Off",
            boostGain: "Ganho (0-1000)",
            enableBoost: "Ativar boost do Spotify",
            notRunning: "ProcessAudioBooster (app Windows) não está aberto.",
            notRunningSub: "Baixe o aplicativo gratuito de código aberto para aumentar o Spotify acima de 100% sem cabos virtuais.",
            downloadMsi: "Baixar MSI",
            retry: "Tentar novamente",
            downloadMsg: "Abra a pasta Downloads e execute o instalador MSI para funcionar!",
            updateMsg: "Abra a pasta Downloads e execute o instalador MSI para atualizar!",
            updateAvailable: "Atualização disponível: v{new} (atual: v{cur})",
            downloadUpdate: "Baixar atualização (MSI)",
            spotifyVolume: "Volume padrão do Spotify",
            replaceBar: "Substituir barra de volume",
            language: "Idioma",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Opções do Audio Booster",
            muteTooltip: "Mudo / Som",
            openSettings: "Abrir configurações do Audio Booster",
        },
        ru: {
            label: "Русский",
            title: "Усилитель звука",
            connecting: "Подключение...",
            bypassed: "Отключен",
            active: "Активен",
            ready: "Готов",
            offline: "Не запущен",
            off: "Выкл",
            boostGain: "Усиление (0-1000)",
            enableBoost: "Включить усиление Spotify",
            notRunning: "Приложение ProcessAudioBooster (Windows) не запущено.",
            notRunningSub: "Скачайте бесплатное приложение с открытым исходным кодом для усиления звука выше 100% без виртуальных кабелей.",
            downloadMsi: "Скачать MSI",
            retry: "Повторить",
            downloadMsg: "Откройте папку Загрузки и запустите установщик MSI для работы усилителя!",
            updateMsg: "Откройте папку Загрузки и запустите MSI для обновления!",
            updateAvailable: "Доступно обновление: v{new} (текущая: v{cur})",
            downloadUpdate: "Скачать обновление (MSI)",
            spotifyVolume: "Стандартная громкость Spotify",
            replaceBar: "Заменить ползунок громкости",
            language: "Язык",
            autoLang: "Авто (Spotify)",
            optionsTooltip: "Настройки усилителя звука",
            muteTooltip: "Выключить / включить звук",
            openSettings: "Открыть настройки усилителя",
        },
        ar: {
            label: "العربية",
            rtl: true,
            title: "مضخم الصوت",
            connecting: "جارٍ الاتصال...",
            bypassed: "متوقف",
            active: "نشط",
            ready: "جاهز",
            offline: "غير متصل",
            off: "إيقاف",
            boostGain: "مستوى التضخيم (0-1000)",
            enableBoost: "تفعيل تضخيم سبوتيفاي",
            notRunning: "تطبيق ProcessAudioBooster لنظام ويندوز لا يعمل.",
            notRunningSub: "قم بتنزيل وتثبيت التطبيق المجاني لرفع صوت سبوتيفاي فوق 100% بدون كابلات افتراضية.",
            downloadMsi: "تنزيل MSI",
            retry: "إعادة المحاولة",
            downloadMsg: "تحقق من مجلد التنزيلات وشغّل ملف MSI ليعمل مضخم الصوت!",
            updateMsg: "تحقق من مجلد التنزيلات وشغّل ملف MSI للتحديث!",
            updateAvailable: "تحديث متاح: v{new} (المثبت: v{cur})",
            downloadUpdate: "تنزيل التحديث (MSI)",
            spotifyVolume: "مستوى صوت سبوتيفاي الافتراضي",
            replaceBar: "استبدال شريط صوت سبوتيفاي",
            language: "اللغة",
            autoLang: "تلقائي (سبوتيفاي)",
            optionsTooltip: "خيارات مضخم الصوت",
            muteTooltip: "كتم / إلغاء الكتم",
            openSettings: "فتح إعدادات مضخم الصوت",
        },
        tr: {
            label: "Türkçe",
            title: "Ses Yükseltici",
            connecting: "Bağlanıyor...",
            bypassed: "Devre dışı",
            active: "Aktif",
            ready: "Hazır",
            offline: "Çevrimdışı",
            off: "Kapalı",
            boostGain: "Yükseltme (0-1000)",
            enableBoost: "Spotify Yükseltmeyi Aç",
            notRunning: "ProcessAudioBooster (Windows uygulaması) çalışmıyor.",
            notRunningSub: "Sanal kablo olmadan Spotify sesini %100 üzerine çıkarmak için ücretsiz açık kaynak uygulamayı indirin.",
            downloadMsi: "MSI İndir",
            retry: "Tekrar Dene",
            downloadMsg: "İndirilenler klasörünü kontrol edin ve MSI yükleyiciyi çalıştırın!",
            updateMsg: "Güncellemek için İndirilenler klasöründeki MSI yükleyiciyi çalıştırın!",
            updateAvailable: "Güncelleme mevcut: v{new} (yüklü: v{cur})",
            downloadUpdate: "Güncellemeyi İndir (MSI)",
            spotifyVolume: "Varsayılan Spotify Sesi",
            replaceBar: "Spotify ses çubuğunu değiştir",
            language: "Dil",
            autoLang: "Otomatik (Spotify)",
            optionsTooltip: "Ses Yükseltici Ayarları",
            muteTooltip: "Sessize Al / Aç",
            openSettings: "Ses Yükseltici ayarlarını aç",
        },
        it: {
            label: "Italiano",
            title: "Audio Booster",
            connecting: "Connessione...",
            bypassed: "In pausa",
            active: "Attivo",
            ready: "Pronto",
            offline: "Offline",
            off: "Off",
            boostGain: "Guadagno (0-1000)",
            enableBoost: "Attiva boost Spotify",
            notRunning: "ProcessAudioBooster (app Windows) non è in esecuzione.",
            notRunningSub: "Scarica l'app gratuita open-source per aumentare il volume di Spotify oltre il 100% senza cavi virtuali.",
            downloadMsi: "Scarica MSI",
            retry: "Riprova",
            downloadMsg: "Controlla la cartella Download ed esegui il file MSI per farlo funzionare!",
            updateMsg: "Controlla la cartella Download ed esegui il file MSI per aggiornare!",
            updateAvailable: "Aggiornamento disponibile: v{new} (attuale: v{cur})",
            downloadUpdate: "Scarica aggiornamento (MSI)",
            spotifyVolume: "Volume predefinito Spotify",
            replaceBar: "Sostituisci barra volume",
            language: "Lingua",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Opzioni Audio Booster",
            muteTooltip: "Muto / Audio",
            openSettings: "Apri impostazioni Audio Booster",
        },
        pl: {
            label: "Polski",
            title: "Wzmacniacz dźwięku",
            connecting: "Łączenie...",
            bypassed: "Wyłączony",
            active: "Aktywny",
            ready: "Gotowy",
            offline: "Offline",
            off: "Wył.",
            boostGain: "Wzmocnienie (0-1000)",
            enableBoost: "Włącz wzmacniacz Spotify",
            notRunning: "ProcessAudioBooster (aplikacja Windows) nie jest uruchomiona.",
            notRunningSub: "Pobierz darmową aplikację open-source, aby wzmocnić Spotify powyżej 100% bez wirtualnych kabli.",
            downloadMsi: "Pobierz MSI",
            retry: "Ponów",
            downloadMsg: "Sprawdź folder Pobrane i uruchom instalator MSI, aby działało!",
            updateMsg: "Sprawdź folder Pobrane i uruchom instalator MSI, aby zaktualizować!",
            updateAvailable: "Dostępna aktualizacja: v{new} (zainstalowana: v{cur})",
            downloadUpdate: "Pobierz aktualizację (MSI)",
            spotifyVolume: "Domyślna głośność Spotify",
            replaceBar: "Zastąp pasek głośności",
            language: "Język",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Opcje wzmacniacza",
            muteTooltip: "Wycisz / Włącz",
            openSettings: "Otwórz ustawienia wzmacniacza",
        },
        nl: {
            label: "Nederlands",
            title: "Audio Booster",
            connecting: "Verbinden...",
            bypassed: "Gepauzeerd",
            active: "Actief",
            ready: "Gereed",
            offline: "Offline",
            off: "Uit",
            boostGain: "Versterking (0-1000)",
            enableBoost: "Spotify-boost inschakelen",
            notRunning: "ProcessAudioBooster (Windows-app) draait niet.",
            notRunningSub: "Download de gratis open-source Windows-app om Spotify boven 100% te versterken zonder virtuele kabels.",
            downloadMsi: "Download MSI",
            retry: "Opnieuw",
            downloadMsg: "Open je map Downloads en start het MSI-installatiebestand!",
            updateMsg: "Open je map Downloads en start het MSI-bestand om bij te werken!",
            updateAvailable: "Update beschikbaar: v{new} (huidig: v{cur})",
            downloadUpdate: "Update downloaden (MSI)",
            spotifyVolume: "Standaard Spotify-volume",
            replaceBar: "Vervang Spotify-volumebalk",
            language: "Taal",
            autoLang: "Auto (Spotify)",
            optionsTooltip: "Audio Booster opties",
            muteTooltip: "Dempen / Geluid",
            openSettings: "Audio Booster instellingen openen",
        },
        ja: {
            label: "日本語",
            title: "オーディオ ブースター",
            connecting: "接続中...",
            bypassed: "一時停止",
            active: "有効",
            ready: "待機中",
            offline: "オフライン",
            off: "オフ",
            boostGain: "ブースト音量 (0-1000)",
            enableBoost: "Spotifyブーストを有効にする",
            notRunning: "ProcessAudioBooster (Windowsアプリ) が起動していません。",
            notRunningSub: "仮想ケーブルなしでSpotifyの音量を100%以上に増幅する無料アプリをインストールしてください。",
            downloadMsi: "MSIをダウンロード",
            retry: "再試行",
            downloadMsg: "ダウンロードフォルダを開き、MSIインストーラーを実行してください！",
            updateMsg: "ダウンロードフォルダからMSIインストーラーを実行して更新してください！",
            updateAvailable: "アップデート可能: v{new} (現在: v{cur})",
            downloadUpdate: "アップデートをダウンロード (MSI)",
            spotifyVolume: "Spotify 標準音量",
            replaceBar: "Spotifyの音量バーを置き換える",
            language: "言語",
            autoLang: "自動 (Spotify)",
            optionsTooltip: "オーディオ ブースター設定",
            muteTooltip: "ミュート切替",
            openSettings: "オーディオ ブースター設定を開く",
        },
        ko: {
            label: "한국어",
            title: "오디오 부스터",
            connecting: "연결 중...",
            bypassed: "일시중지",
            active: "활성",
            ready: "준비됨",
            offline: "오프라인",
            off: "꺼짐",
            boostGain: "부스트 게인 (0-1000)",
            enableBoost: "Spotify 부스트 켜기",
            notRunning: "ProcessAudioBooster (Windows 앱)가 실행 중이 아닙니다.",
            notRunningSub: "가상 케이블 없이 Spotify 볼륨을 100% 이상으로 키우려면 무료 오픈소스 앱을 설치하세요.",
            downloadMsi: "MSI 다운로드",
            retry: "다시 시도",
            downloadMsg: "다운로드 폴더를 확인하고 MSI 설치 파일을 실행해 주세요!",
            updateMsg: "다운로드 폴더에서 MSI 설치 파일을 실행해 업데이트하세요!",
            updateAvailable: "업데이트 가능: v{new} (현재: v{cur})",
            downloadUpdate: "업데이트 다운로드 (MSI)",
            spotifyVolume: "Spotify 기본 볼륨",
            replaceBar: "Spotify 볼륨 바 대체",
            language: "언어",
            autoLang: "자동 (Spotify)",
            optionsTooltip: "오디오 부스터 옵션",
            muteTooltip: "음소거 / 해제",
            openSettings: "오디오 부스터 설정 열기",
        },
        zh: {
            label: "中文",
            title: "音频增强器",
            connecting: "连接中...",
            bypassed: "已暂停",
            active: "运行中",
            ready: "就绪",
            offline: "未连接",
            off: "关",
            boostGain: "音量增益 (0-1000)",
            enableBoost: "启用 Spotify 音量增强",
            notRunning: "ProcessAudioBooster (Windows 伴侣应用) 未运行。",
            notRunningSub: "下载并安装免费的开源 Windows 应用，无需虚拟声卡即可突破 100% 音量。",
            downloadMsi: "下载 MSI",
            retry: "重试",
            downloadMsg: "请检查下载文件夹并运行 MSI 安装包以启用音频增强！",
            updateMsg: "请检查下载文件夹并运行 MSI 安装包进行更新！",
            updateAvailable: "发现新版本：v{new}（当前：v{cur}）",
            downloadUpdate: "下载更新 (MSI)",
            spotifyVolume: "Spotify 默认音量",
            replaceBar: "替换 Spotify 音量条",
            language: "语言",
            autoLang: "自动 (Spotify)",
            optionsTooltip: "音频增强器选项",
            muteTooltip: "静音 / 取消静音",
            openSettings: "打开音频增强器设置",
        },
        hi: {
            label: "हिन्दी",
            title: "ऑडियो बूस्टर",
            connecting: "कनेक्ट हो रहा है...",
            bypassed: "रुका हुआ",
            active: "सक्रिय",
            ready: "तैयार",
            offline: "ऑफ़लाइन",
            off: "बंद",
            boostGain: "बूस्ट गेन (0-1000)",
            enableBoost: "Spotify बूस्ट चालू करें",
            notRunning: "ProcessAudioBooster (Windows ऐप) नहीं चल रहा है।",
            notRunningSub: "बिना वर्चुअल केबल के Spotify की आवाज़ 100% से अधिक बढ़ाने के लिए मुफ़्त Windows ऐप इंस्टॉल करें।",
            downloadMsi: "MSI डाउनलोड करें",
            retry: "पुनः प्रयास",
            downloadMsg: "अपने Downloads फ़ोल्डर में MSI इंस्टॉलर चलाएँ ताकि यह काम करे!",
            updateMsg: "अपडेट करने के लिए Downloads फ़ोल्डर में MSI इंस्टॉलर चलाएँ!",
            updateAvailable: "नया अपडेट उपलब्ध: v{new} (मौजूदा: v{cur})",
            downloadUpdate: "अपडेट डाउनलोड करें (MSI)",
            spotifyVolume: "Spotify डिफ़ॉल्ट वॉल्यूम",
            replaceBar: "Spotify वॉल्यूम बार बदलें",
            language: "भाषा",
            autoLang: "ऑटो (Spotify)",
            optionsTooltip: "ऑडियो बूस्टर विकल्प",
            muteTooltip: "म्यूट / अनम्यूट",
            openSettings: "ऑडियो बूस्टर सेटिंग्स खोलें",
        },
        id: {
            label: "Bahasa Indonesia",
            title: "Audio Booster",
            connecting: "Menghubungkan...",
            bypassed: "Dijeda",
            active: "Aktif",
            ready: "Siap",
            offline: "Offline",
            off: "Mati",
            boostGain: "Boost Gain (0-1000)",
            enableBoost: "Aktifkan Boost Spotify",
            notRunning: "ProcessAudioBooster (aplikasi Windows) tidak berjalan.",
            notRunningSub: "Unduh aplikasi Windows open-source gratis untuk menaikkan volume Spotify di atas 100% tanpa kabel virtual.",
            downloadMsi: "Unduh MSI",
            retry: "Coba Lagi",
            downloadMsg: "Cek folder Downloads Anda dan jalankan installer MSI agar berfungsi!",
            updateMsg: "Cek folder Downloads Anda dan jalankan installer MSI untuk memperbarui!",
            updateAvailable: "Pembaruan tersedia: v{new} (terpasang: v{cur})",
            downloadUpdate: "Unduh Pembaruan (MSI)",
            spotifyVolume: "Volume Default Spotify",
            replaceBar: "Ganti bilah volume Spotify",
            language: "Bahasa",
            autoLang: "Otomatis (Spotify)",
            optionsTooltip: "Opsi Audio Booster",
            muteTooltip: "Bisukan / Bunyikan",
            openSettings: "Buka pengaturan Audio Booster",
        },
        uk: {
            label: "Українська",
            title: "Підсилювач звуку",
            connecting: "Підключення...",
            bypassed: "Призупинено",
            active: "Активний",
            ready: "Готовий",
            offline: "Офлайн",
            off: "Вимк",
            boostGain: "Підсилення (0-1000)",
            enableBoost: "Увімкнути підсилення Spotify",
            notRunning: "Програма ProcessAudioBooster (Windows) не запущена.",
            notRunningSub: "Завантажте безкоштовну програму з відкритим кодом, щоб підсилити Spotify понад 100% без віртуальних кабелів.",
            downloadMsi: "Завантажити MSI",
            retry: "Повторити",
            downloadMsg: "Перевірте папку Завантаження та запустіть інсталятор MSI!",
            updateMsg: "Перевірте папку Завантаження та запустіть MSI для оновлення!",
            updateAvailable: "Доступне оновлення: v{new} (встановлено: v{cur})",
            downloadUpdate: "Завантажити оновлення (MSI)",
            spotifyVolume: "Стандартна гучність Spotify",
            replaceBar: "Замінити панель гучності",
            language: "Мова",
            autoLang: "Авто (Spotify)",
            optionsTooltip: "Налаштування підсилювача",
            muteTooltip: "Вимкнути / увімкнути звук",
            openSettings: "Відкрити налаштування підсилювача",
        },
        vi: {
            label: "Tiếng Việt",
            title: "Tăng Âm Lượng",
            connecting: "Đang kết nối...",
            bypassed: "Tạm dừng",
            active: "Hoạt động",
            ready: "Sẵn sàng",
            offline: "Ngoại tuyến",
            off: "Tắt",
            boostGain: "Mức tăng (0-1000)",
            enableBoost: "Bật tăng âm Spotify",
            notRunning: "ProcessAudioBooster (ứng dụng Windows) chưa chạy.",
            notRunningSub: "Tải và cài đặt ứng dụng Windows miễn phí để tăng âm lượng Spotify trên 100% không cần cáp ảo.",
            downloadMsi: "Tải MSI",
            retry: "Thử lại",
            downloadMsg: "Kiểm tra thư mục Downloads và chạy tệp MSI để sử dụng!",
            updateMsg: "Kiểm tra thư mục Downloads và chạy tệp MSI để cập nhật!",
            updateAvailable: "Có bản cập nhật mới: v{new} (hiện tại: v{cur})",
            downloadUpdate: "Tải bản cập nhật (MSI)",
            spotifyVolume: "Âm lượng mặc định Spotify",
            replaceBar: "Thay thanh âm lượng Spotify",
            language: "Ngôn ngữ",
            autoLang: "Tự động (Spotify)",
            optionsTooltip: "Tùy chọn Tăng Âm Lượng",
            muteTooltip: "Tắt / Bật tiếng",
            openSettings: "Mở cài đặt Tăng Âm Lượng",
        },
    };

    const SPEAKER_ICON = `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"/>
        <path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127v1.55z"/>
    </svg>`;

    const MUTED_ICON = `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M13.86 5.47a.75.75 0 0 0-1.061 0l-1.47 1.47-1.47-1.47A.75.75 0 0 0 8.8 6.53L10.269 8l-1.47 1.47a.75.75 0 1 0 1.06 1.06l1.47-1.47 1.47 1.47a.75.75 0 0 0 1.06-1.06L12.39 8l1.47-1.47a.75.75 0 0 0 0-1.06z"/>
        <path d="M10.116 1.5A.75.75 0 0 0 8.991.85l-6.925 4a3.642 3.642 0 0 0-1.33 4.967 3.639 3.639 0 0 0 1.33 1.332l6.925 4a.75.75 0 0 0 1.125-.649v-1.906a4.73 4.73 0 0 1-1.5-.694v1.3L2.817 9.852a2.141 2.141 0 0 1-.781-2.92c.187-.324.456-.594.78-.782l5.8-3.35v1.3c.45-.313.956-.55 1.5-.694V1.5z"/>
    </svg>`;

    function detectAutoLanguage() {
        let raw = "";
        try {
            if (Spicetify.Locale && typeof Spicetify.Locale.getLocale === "function") {
                raw = String(Spicetify.Locale.getLocale() || "");
            }
        } catch (_) {
            // fallback
        }
        if (!raw) {
            raw = String(navigator.language || "en");
        }
        const base = raw.toLowerCase().split(/[-_]/)[0];
        return TRANSLATIONS[base] ? base : "en";
    }

    let selectedLang = localStorage.getItem(STORAGE_LANG_KEY) || "auto";
    if (selectedLang !== "auto" && !TRANSLATIONS[selectedLang]) {
        selectedLang = "auto";
    }

    function getLangDict() {
        const code = selectedLang === "auto" ? detectAutoLanguage() : selectedLang;
        return TRANSLATIONS[code] || TRANSLATIONS.en;
    }

    function t(key) {
        const dict = getLangDict();
        return dict[key] || TRANSLATIONS.en[key] || key;
    }

    const STYLE_ID = "pab-spicetify-styles";
    if (!document.getElementById(STYLE_ID)) {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            .pab-hidden-native-vol {
                display: none !important;
            }
            #pab-inline-bar {
                display: none;
                align-items: center;
                gap: 6px;
                margin-left: 4px;
                color: var(--spice-subtext, #b3b3b3);
            }
            #pab-inline-mute,
            #pab-playbar-btn {
                background: transparent;
                border: none;
                color: var(--spice-subtext, #b3b3b3);
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
                padding: 0;
            }
            #pab-inline-mute:hover,
            #pab-playbar-btn:hover {
                color: var(--spice-text, #ffffff);
            }
            #pab-playbar-btn {
                display: none;
            }
            #pab-inline-slider {
                width: 96px;
                height: 4px;
                accent-color: #1db954;
                cursor: pointer;
                margin: 0;
            }
            #pab-inline-pct {
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 999px;
                color: var(--spice-text, #ffffff);
                font-size: 11px;
                font-weight: 700;
                padding: 2px 7px;
                min-width: 44px;
                text-align: center;
                cursor: pointer;
                line-height: 1.4;
            }
            #pab-inline-pct:hover {
                border-color: #1db954;
                color: #1db954;
            }
            #pab-popover {
                position: fixed;
                right: 24px;
                bottom: 92px;
                width: 304px;
                background: var(--spice-card, #181818);
                color: var(--spice-text, #ffffff);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 10px;
                padding: 14px 16px;
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65);
                z-index: 99999;
                font-family: var(--font-family, CircularSp, sans-serif);
                font-size: 13px;
                display: none;
            }
            #pab-popover.pab-open { display: block; }
            #pab-popover.pab-from-top {
                top: 56px;
                bottom: auto;
                right: 24px;
            }
            .pab-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;
            }
            .pab-title {
                font-weight: 700;
                font-size: 14px;
            }
            .pab-badge {
                font-size: 11px;
                padding: 2px 7px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.1);
                color: var(--spice-subtext, #b3b3b3);
            }
            .pab-badge.pab-ok {
                background: rgba(29, 185, 84, 0.2);
                color: #1db954;
            }
            .pab-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                margin-bottom: 6px;
            }
            .pab-sub {
                color: var(--spice-subtext, #b3b3b3);
                font-size: 12px;
            }
            .pab-input-wrap {
                display: flex;
                align-items: center;
                gap: 4px;
            }
            #pab-gain-input,
            #pab-lang-select {
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 5px;
                color: inherit;
                padding: 3px 6px;
                font-size: 12px;
            }
            #pab-gain-input {
                width: 60px;
                text-align: right;
                font-size: 13px;
                font-weight: 600;
            }
            #pab-lang-select option {
                background: #181818;
                color: #ffffff;
            }
            .pab-slider {
                width: 100%;
                accent-color: #1db954;
                cursor: pointer;
                margin: 2px 0 10px 0;
            }
            .pab-toggle {
                display: flex;
                align-items: center;
                gap: 8px;
                cursor: pointer;
                user-select: none;
                margin-top: 6px;
            }
            .pab-divider {
                height: 1px;
                background: rgba(255, 255, 255, 0.08);
                margin: 10px 0;
            }
            .pab-offline {
                color: var(--spice-subtext, #b3b3b3);
                line-height: 1.45;
                font-size: 12px;
            }
            .pab-notice {
                margin-top: 8px;
                padding: 8px 10px;
                border-radius: 6px;
                background: rgba(29, 185, 84, 0.15);
                border: 1px solid rgba(29, 185, 84, 0.35);
                color: #d7fbe3;
                font-size: 12px;
                line-height: 1.4;
                display: none;
            }
            .pab-update-banner {
                margin-bottom: 10px;
                padding: 8px 10px;
                border-radius: 6px;
                background: rgba(29, 185, 84, 0.14);
                border: 1px solid rgba(29, 185, 84, 0.35);
                font-size: 12px;
                display: none;
            }
            .pab-actions {
                display: flex;
                gap: 8px;
                margin-top: 10px;
            }
            .pab-btn {
                flex: 1;
                padding: 7px 10px;
                border-radius: 999px;
                border: none;
                cursor: pointer;
                font-size: 12px;
                font-weight: 700;
                text-align: center;
                text-decoration: none;
            }
            .pab-btn-primary {
                background: #1db954;
                color: #000000;
            }
            .pab-btn-secondary {
                background: rgba(255, 255, 255, 0.12);
                color: #ffffff;
            }
        `;
        document.head.appendChild(style);
    }

    // State
    let replaceVolumeBar = localStorage.getItem(STORAGE_MODE_KEY) !== "false";
    let isOpen = false;
    let isOnline = false;
    let hasCheckedStatus = false;
    let isAttached = false;
    let currentGain = 150;
    let lastNonZeroGain = 150;
    let boostEnabled = true;
    let appVersion = null;
    let latestReleaseInfo = null;
    let updateChecked = false;
    let sendTimer = null;
    let pendingGain = null;
    let gainRequestSeq = 0;
    let offlinePollTimer = null;
    let syncTimer = null;
    let isInstallNoticeForUpdate = false;

    async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
            return await fetch(url, controller ? { ...options, signal: controller.signal } : options);
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    function cancelPendingGain() {
        if (sendTimer) {
            clearTimeout(sendTimer);
            sendTimer = null;
        }
        pendingGain = null;
    }

    function scheduleOfflinePoll() {
        if (offlinePollTimer) {
            clearTimeout(offlinePollTimer);
            offlinePollTimer = null;
        }
        if (isOnline) return;
        const delay = isOpen ? 2500 : 10000;
        offlinePollTimer = setTimeout(() => {
            offlinePollTimer = null;
            if (!isOnline) fetchStatus();
        }, delay);
    }

    // Popover UI
    const popover = document.createElement("div");
    popover.id = "pab-popover";
    popover.innerHTML = `
        <div class="pab-header">
            <span class="pab-title" id="pab-title-text"></span>
            <span class="pab-badge" id="pab-status-badge"></span>
        </div>
        <div id="pab-update-banner" class="pab-update-banner">
            <div id="pab-update-text" style="margin-bottom:6px;"></div>
            <button class="pab-btn pab-btn-primary" id="pab-update-btn" type="button" style="width:100%;"></button>
        </div>
        <div id="pab-controls" style="display:none;">
            <div class="pab-row">
                <span id="pab-gain-label"></span>
                <div class="pab-input-wrap">
                    <input id="pab-gain-input" type="number" min="0" max="1000" value="150" />
                    <span>%</span>
                </div>
            </div>
            <input id="pab-gain-slider" class="pab-slider" type="range" min="0" max="1000" step="1" value="150" />
            <label class="pab-toggle">
                <input id="pab-enable-toggle" type="checkbox" checked />
                <span id="pab-enable-label"></span>
            </label>
        </div>
        <div id="pab-offline" class="pab-offline" style="display:none;">
            <div><strong id="pab-offline-title"></strong></div>
            <div id="pab-offline-sub" style="margin-top:6px;"></div>
            <div class="pab-actions">
                <button class="pab-btn pab-btn-primary" id="pab-download-btn" type="button"></button>
                <button class="pab-btn pab-btn-secondary" id="pab-retry-btn" type="button"></button>
            </div>
        </div>
        <div id="pab-download-notice" class="pab-notice"></div>
        <div class="pab-divider"></div>
        <div class="pab-row">
            <span class="pab-sub" id="pab-native-vol-title"></span>
            <span class="pab-sub" id="pab-native-vol-label">100%</span>
        </div>
        <input id="pab-native-vol-slider" class="pab-slider" type="range" min="0" max="100" step="1" value="100" />
        <label class="pab-toggle">
            <input id="pab-replace-toggle" type="checkbox" />
            <span id="pab-replace-label"></span>
        </label>
        <div class="pab-row" style="margin-top:10px; margin-bottom:0;">
            <span class="pab-sub" id="pab-lang-label"></span>
            <select id="pab-lang-select"></select>
        </div>
    `;
    document.body.appendChild(popover);

    const titleText = popover.querySelector("#pab-title-text");
    const badge = popover.querySelector("#pab-status-badge");
    const updateBanner = popover.querySelector("#pab-update-banner");
    const updateText = popover.querySelector("#pab-update-text");
    const updateBtn = popover.querySelector("#pab-update-btn");
    const controlsEl = popover.querySelector("#pab-controls");
    const gainLabel = popover.querySelector("#pab-gain-label");
    const enableLabel = popover.querySelector("#pab-enable-label");
    const offlineEl = popover.querySelector("#pab-offline");
    const offlineTitle = popover.querySelector("#pab-offline-title");
    const offlineSub = popover.querySelector("#pab-offline-sub");
    const downloadBtn = popover.querySelector("#pab-download-btn");
    const downloadNotice = popover.querySelector("#pab-download-notice");
    const slider = popover.querySelector("#pab-gain-slider");
    const input = popover.querySelector("#pab-gain-input");
    const enableToggle = popover.querySelector("#pab-enable-toggle");
    const nativeVolTitle = popover.querySelector("#pab-native-vol-title");
    const nativeVolSlider = popover.querySelector("#pab-native-vol-slider");
    const nativeVolLabel = popover.querySelector("#pab-native-vol-label");
    const replaceToggle = popover.querySelector("#pab-replace-toggle");
    const replaceLabel = popover.querySelector("#pab-replace-label");
    const langLabel = popover.querySelector("#pab-lang-label");
    const langSelect = popover.querySelector("#pab-lang-select");
    const retryBtn = popover.querySelector("#pab-retry-btn");
    replaceToggle.checked = replaceVolumeBar;

    // Inline replacement volume bar
    const inlineBar = document.createElement("div");
    inlineBar.id = "pab-inline-bar";
    inlineBar.innerHTML = `
        <button id="pab-inline-mute" type="button">${SPEAKER_ICON}</button>
        <input id="pab-inline-slider" type="range" min="0" max="1000" step="1" value="150" />
        <button id="pab-inline-pct" type="button">150%</button>
    `;
    const inlineMuteBtn = inlineBar.querySelector("#pab-inline-mute");
    const inlineSlider = inlineBar.querySelector("#pab-inline-slider");
    const inlinePctBtn = inlineBar.querySelector("#pab-inline-pct");

    // Standalone playbar button
    const standalonePlaybarBtn = document.createElement("button");
    standalonePlaybarBtn.id = "pab-playbar-btn";
    standalonePlaybarBtn.type = "button";
    standalonePlaybarBtn.innerHTML = SPEAKER_ICON;
    standalonePlaybarBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePopover(false);
    });

    // Topbar button (next to Marketplace)
    let topbarBtn = null;
    if (Spicetify.Topbar && Spicetify.Topbar.Button) {
        topbarBtn = new Spicetify.Topbar.Button(
            t("optionsTooltip"),
            SPEAKER_ICON,
            () => togglePopover(true),
            false
        );
    }

    function populateLanguageSelect() {
        langSelect.innerHTML = "";
        const autoOpt = document.createElement("option");
        autoOpt.value = "auto";
        autoOpt.textContent = t("autoLang");
        langSelect.appendChild(autoOpt);

        for (const [code, dict] of Object.entries(TRANSLATIONS)) {
            const opt = document.createElement("option");
            opt.value = code;
            opt.textContent = dict.label;
            langSelect.appendChild(opt);
        }
        langSelect.value = selectedLang;
    }

    function applyTranslations() {
        const dict = getLangDict();
        popover.dir = dict.rtl ? "rtl" : "ltr";
        titleText.textContent = t("title");
        gainLabel.textContent = t("boostGain");
        enableLabel.textContent = t("enableBoost");
        offlineTitle.textContent = t("notRunning");
        offlineSub.textContent = t("notRunningSub");
        downloadBtn.textContent = t("downloadMsi");
        retryBtn.textContent = t("retry");
        updateBtn.textContent = t("downloadUpdate");
        nativeVolTitle.textContent = t("spotifyVolume");
        replaceLabel.textContent = t("replaceBar");
        langLabel.textContent = t("language");
        inlineMuteBtn.title = t("muteTooltip");
        inlinePctBtn.title = t("openSettings");
        if (topbarBtn) {
            topbarBtn.label = t("optionsTooltip");
        }
        populateLanguageSelect();
        updateStatusBadgeAndTooltips();
        if (latestReleaseInfo && latestReleaseInfo.version && appVersion && compareVersions(latestReleaseInfo.version, appVersion) > 0) {
            updateText.textContent = t("updateAvailable")
                .replace("{new}", latestReleaseInfo.version)
                .replace("{cur}", appVersion);
        }
    }

    function updateStatusBadgeAndTooltips() {
        if (!isOnline) {
            badge.classList.remove("pab-ok");
            badge.textContent = t("offline");
            standalonePlaybarBtn.title = `${t("title")} (${t("offline")})`;
        } else {
            badge.classList.toggle("pab-ok", boostEnabled);
            if (!boostEnabled) {
                badge.textContent = t("bypassed");
            } else if (isAttached) {
                badge.textContent = `${currentGain}% ${t("active")}`;
            } else {
                badge.textContent = `${currentGain}% ${t("ready")}`;
            }
            standalonePlaybarBtn.title = boostEnabled
                ? `${t("title")} (${currentGain}%)`
                : `${t("title")} (${t("bypassed")})`;
        }
        inlinePctBtn.textContent = boostEnabled ? `${currentGain}%` : t("off");
    }

    function compareVersions(a, b) {
        const pa = String(a || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
        const pb = String(b || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
        const len = Math.max(pa.length, pb.length);
        for (let i = 0; i < len; i++) {
            const va = pa[i] || 0;
            const vb = pb[i] || 0;
            if (va !== vb) return va - vb;
        }
        return 0;
    }

    async function fetchLatestRelease() {
        if (latestReleaseInfo && latestReleaseInfo.version) return latestReleaseInfo;
        const extForOs = USER_OS === "macos" ? ".pkg" : (USER_OS === "linux" ? ".deb" : ".msi");
        const fallbackUrl = FALLBACK_URLS[USER_OS] || FALLBACK_URLS.windows;
        try {
            const res = await fetchWithTimeout(LATEST_RELEASE_API, { cache: "no-store" }, 5000);
            if (!res.ok) throw new Error("HTTP " + res.status);
            const rel = await res.json();
            const asset = Array.isArray(rel.assets)
                ? rel.assets.find((a) => a.name && a.name.toLowerCase().endsWith(extForOs))
                : null;
            latestReleaseInfo = {
                version: String(rel.tag_name || "").replace(/^v/i, ""),
                downloadUrl: asset ? asset.browser_download_url : fallbackUrl,
            };
            return latestReleaseInfo;
        } catch (_) {
            return {
                version: "",
                downloadUrl: fallbackUrl,
            };
        }
    }

    async function checkForAppUpdate() {
        if (updateChecked || !appVersion) return;
        updateChecked = true;
        const info = await fetchLatestRelease();
        if (info.version && compareVersions(info.version, appVersion) > 0) {
            updateText.textContent = t("updateAvailable")
                .replace("{new}", info.version)
                .replace("{cur}", appVersion);
            updateBanner.style.display = "block";
        } else {
            updateBanner.style.display = "none";
            if (isInstallNoticeForUpdate) {
                downloadNotice.style.display = "none";
                isInstallNoticeForUpdate = false;
            }
        }
    }

    async function triggerMsiDownload(isUpdate) {
        isInstallNoticeForUpdate = Boolean(isUpdate);
        const info = await fetchLatestRelease();
        const url = info.downloadUrl || FALLBACK_URLS[USER_OS] || FALLBACK_URLS.windows;
        const a = document.createElement("a");
        a.href = url;
        a.download = "";
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        document.body.appendChild(a);
        a.click();
        a.remove();

        const msg = isUpdate ? t("updateMsg") : t("downloadMsg");
        downloadNotice.textContent = msg;
        downloadNotice.style.display = "block";
        if (typeof Spicetify.showNotification === "function") {
            Spicetify.showNotification(msg, false, 6000);
        }
    }

    function syncNativeVolumeControl() {
        try {
            const vol = Math.round(Math.max(0, Math.min(1, Number(Spicetify.Player.getVolume()))) * 100);
            nativeVolSlider.value = String(vol);
            nativeVolLabel.textContent = `${vol}%`;
        } catch (_) {
            // Ignore
        }
    }

    function findNativeVolumeBar() {
        return (
            document.querySelector('[data-testid="volume-bar"]') ||
            document.querySelector(".volume-bar")
        );
    }

    function syncDisplayMode() {
        const nativeVol = findNativeVolumeBar();
        if (!nativeVol || !nativeVol.parentElement) {
            return;
        }

        const shouldReplace = replaceVolumeBar && isOnline;
        nativeVol.classList.toggle("pab-hidden-native-vol", shouldReplace);

        if (inlineBar.parentElement !== nativeVol.parentElement) {
            nativeVol.insertAdjacentElement("afterend", inlineBar);
        }
        if (standalonePlaybarBtn.parentElement !== nativeVol.parentElement) {
            nativeVol.insertAdjacentElement("beforebegin", standalonePlaybarBtn);
        }

        inlineBar.style.display = shouldReplace ? "inline-flex" : "none";
        // Never flash the standalone playbar button while replaceVolumeBar is enabled and online (or still connecting)
        const showStandalone = !replaceVolumeBar || (hasCheckedStatus && !isOnline);
        standalonePlaybarBtn.style.display = showStandalone ? "inline-flex" : "none";
    }

    function updateInlineVisuals() {
        inlineSlider.value = String(currentGain);
        inlineMuteBtn.innerHTML = (currentGain === 0 || !boostEnabled) ? MUTED_ICON : SPEAKER_ICON;
        updateStatusBadgeAndTooltips();
    }

    function applyStatus(data) {
        hasCheckedStatus = true;
        isOnline = true;
        if (offlinePollTimer) {
            clearTimeout(offlinePollTimer);
            offlinePollTimer = null;
        }
        if (!isInstallNoticeForUpdate) {
            downloadNotice.style.display = "none";
        }
        isAttached = Boolean(data.attached);
        currentGain = Number(data.gain) || 0;
        if (currentGain > 0) {
            lastNonZeroGain = currentGain;
        }
        boostEnabled = Boolean(data.enabled);
        if (data.version) {
            appVersion = String(data.version);
            checkForAppUpdate();
        }

        controlsEl.style.display = "block";
        offlineEl.style.display = "none";
        slider.value = String(currentGain);
        if (document.activeElement !== input) {
            input.value = String(currentGain);
        }
        enableToggle.checked = boostEnabled;

        updateInlineVisuals();
        syncDisplayMode();
    }

    function showOffline() {
        hasCheckedStatus = true;
        isOnline = false;
        isAttached = false;
        controlsEl.style.display = "none";
        offlineEl.style.display = "block";
        updateInlineVisuals();
        syncDisplayMode();
        scheduleOfflinePoll();
    }

    async function fetchStatus() {
        try {
            const res = await fetchWithTimeout(`${API_BASE}/status`, { cache: "no-store" }, 2500);
            if (!res.ok) throw new Error("HTTP " + res.status);
            const data = await res.json();
            applyStatus(data);
        } catch (_) {
            showOffline();
        }
    }

    async function postEnabled(enabled) {
        try {
            const res = await fetchWithTimeout(`${API_BASE}/enabled?value=${enabled ? 1 : 0}`, { method: "POST" }, 2500);
            if (res.ok) {
                const data = await res.json();
                applyStatus(data);
            }
        } catch (_) {
            showOffline();
        }
    }

    async function postGain(val) {
        const clamped = Math.max(0, Math.min(1000, Math.round(Number(val) || 0)));
        const seq = ++gainRequestSeq;
        try {
            const res = await fetchWithTimeout(`${API_BASE}/gain?value=${clamped}`, { method: "POST" }, 2500);
            if (res.ok) {
                const data = await res.json();
                if (seq === gainRequestSeq && pendingGain === null && !sendTimer) {
                    applyStatus(data);
                }
            }
        } catch (_) {
            if (seq === gainRequestSeq) showOffline();
        }
    }

    function scheduleGain(val) {
        pendingGain = val;
        if (sendTimer) return;
        sendTimer = setTimeout(() => {
            sendTimer = null;
            if (pendingGain !== null) {
                const toSend = pendingGain;
                pendingGain = null;
                postGain(toSend);
            }
        }, 40);
    }

    function setLocalGainPreview(val) {
        const clamped = Math.max(0, Math.min(1000, Math.round(Number(val) || 0)));
        currentGain = clamped;
        if (clamped > 0) {
            lastNonZeroGain = clamped;
        }
        slider.value = String(clamped);
        if (document.activeElement !== input) {
            input.value = String(clamped);
        }
        updateInlineVisuals();
    }

    // Inline bar events
    inlineSlider.addEventListener("input", () => {
        setLocalGainPreview(inlineSlider.value);
        scheduleGain(inlineSlider.value);
    });

    inlineMuteBtn.addEventListener("click", () => {
        cancelPendingGain();
        if (!boostEnabled) {
            boostEnabled = true;
            enableToggle.checked = true;
            const target = Math.max(100, lastNonZeroGain);
            setLocalGainPreview(target);
            postEnabled(true).then(() => postGain(target));
            return;
        }
        const target = currentGain > 0 ? 0 : Math.max(100, lastNonZeroGain);
        setLocalGainPreview(target);
        postGain(target);
    });

    inlinePctBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePopover(false);
    });

    // Popover events
    slider.addEventListener("input", () => {
        setLocalGainPreview(slider.value);
        scheduleGain(slider.value);
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            input.blur();
        } else if (e.key === "Escape") {
            e.stopPropagation();
            cancelPendingGain();
            input.value = String(currentGain);
            input.blur();
        }
    });

    input.addEventListener("input", () => {
        if (input.value === "") return;
        const parsed = parseInt(input.value, 10);
        if (Number.isNaN(parsed)) return;
        const clamped = Math.max(0, Math.min(1000, parsed));
        setLocalGainPreview(clamped);
        scheduleGain(clamped);
    });

    input.addEventListener("blur", () => {
        cancelPendingGain();
        const parsed = parseInt(input.value, 10);
        const clamped = Number.isNaN(parsed) ? currentGain : Math.max(0, Math.min(1000, parsed));
        input.value = String(clamped);
        setLocalGainPreview(clamped);
        postGain(clamped);
    });

    enableToggle.addEventListener("change", () => {
        postEnabled(enableToggle.checked);
    });

    nativeVolSlider.addEventListener("input", () => {
        const pct = Math.max(0, Math.min(100, parseInt(nativeVolSlider.value, 10) || 0));
        nativeVolLabel.textContent = `${pct}%`;
        try {
            Spicetify.Player.setVolume(pct / 100);
        } catch (_) {
            // Ignore
        }
    });

    replaceToggle.addEventListener("change", () => {
        replaceVolumeBar = replaceToggle.checked;
        localStorage.setItem(STORAGE_MODE_KEY, replaceVolumeBar ? "true" : "false");
        syncDisplayMode();
    });

    langSelect.addEventListener("change", () => {
        selectedLang = langSelect.value;
        localStorage.setItem(STORAGE_LANG_KEY, selectedLang);
        applyTranslations();
    });

    downloadBtn.addEventListener("click", () => triggerMsiDownload(false));
    updateBtn.addEventListener("click", () => triggerMsiDownload(true));
    retryBtn.addEventListener("click", fetchStatus);

    function togglePopover(fromTop) {
        if (isOpen && popover.classList.contains("pab-from-top") === Boolean(fromTop)) {
            isOpen = false;
            popover.classList.remove("pab-open");
            return;
        }
        isOpen = true;
        popover.classList.toggle("pab-from-top", Boolean(fromTop));
        popover.classList.add("pab-open");
        syncNativeVolumeControl();
        fetchStatus();
    }

    document.addEventListener("click", (e) => {
        if (!isOpen) return;
        if (popover.contains(e.target)) return;
        if (inlineBar.contains(e.target)) return;
        if (standalonePlaybarBtn.contains(e.target)) return;
        if (topbarBtn && topbarBtn.element && topbarBtn.element.contains(e.target)) return;
        isOpen = false;
        popover.classList.remove("pab-open");
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isOpen) {
            isOpen = false;
            popover.classList.remove("pab-open");
        }
    });

    const observer = new MutationObserver(() => {
        if (syncTimer) return;
        syncTimer = setTimeout(() => {
            syncTimer = null;
            syncDisplayMode();
        }, 100);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    try {
        const playbackEvents = Spicetify.Platform?.PlaybackAPI?.getEvents?.();
        playbackEvents?.addListener?.("volume", () => {
            if (isOpen) syncNativeVolumeControl();
        });
    } catch (_) {
        // Ignore if PlaybackAPI events are unavailable
    }

    applyTranslations();
    syncNativeVolumeControl();
    fetchStatus();
})();
