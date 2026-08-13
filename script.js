// ==========================================
// DOSYAYI AÇ
// ==========================================

function dosyayiAc() {

    document.getElementById("anaEkran").style.display = "none";

    document.getElementById("menu").classList.remove("hidden");

}


// ==========================================
// 🕷️ SPIDER-MAN TESTİ
// ==========================================

let spiderPuan = 0;
let spiderSoru = 1;


function spidermanTesti() {

    spiderPuan = 0;
    spiderSoru = 1;

    spiderSoruGoster();

}


function spiderSoruGoster() {

    let soru = "";
    let cevaplar = "";


    if (spiderSoru === 1) {

        soru =
            "Bir örümcek seni ısırdı. Ne yaparsın?";

        cevaplar = `

            <button onclick="spiderCevap(1)">
                🅰️ Bağırırım
            </button>

            <button onclick="spiderCevap(1)">
                🅱️ Google'da araştırırım
            </button>

            <button onclick="spiderCevap(2)">
                🕷️ Güçlerimi keşfetmeye çalışırım
            </button>

            <button onclick="spiderCevap(2)">
                🦅 Örümceği Beşiktaş'a üye yaparım
            </button>

        `;

    }


    else if (spiderSoru === 2) {

        soru =
            "Çocukken Spider-Man gibi duvara tırmanmak için eline UHU sürüp denemiştin. Şimdi gerçekten duvara tırmanabildiğini fark ettin. İlk ne yaparsın?";

        cevaplar = `

            <button onclick="spiderCevap(2)">
                🕷️ Duvara tırmanırım
            </button>

            <button onclick="spiderCevap(2)">
                ❤️ Hemen sevgilime söylerim
            </button>

            <button onclick="spiderCevap(2)">
                😭 UHU'ya haksızlık ettiğimi kabul ederim
            </button>

            <button onclick="spiderCevap(2)">
                🦅 Duvara Beşiktaş bayrağı asarım
            </button>

        `;

    }


    else if (spiderSoru === 3) {

        soru =
            "Şehirde kötü adam gördün. Ne yaparsın?";

        cevaplar = `

            <button onclick="spiderCevap(2)">
                🕷️ Hemen müdahale ederim
            </button>

            <button onclick="spiderCevap(1)">
                🏃 Ben görmedim
            </button>

            <button onclick="spiderCevap(1)">
                📞 Polisi ararım
            </button>

            <button onclick="spiderCevap(2)">
                🦅 Önce hangi takımlı olduğunu sorarım
            </button>

        `;

    }


    else if (spiderSoru === 4) {

        soru =
            "Spider-Man oldun. Kostümünde ne olmalı?";

        cevaplar = `

            <button onclick="spiderCevap(2)">
                🕷️ Spider-Man logosu
            </button>

            <button onclick="spiderCevap(2)">
                🦅 Kocaman Beşiktaş arması
            </button>

            <button onclick="spiderCevap(2)">
                ❤️ Sevgilimin fotoğrafı
            </button>

            <button onclick="spiderCevap(1)">
                🍟 Cips cebi
            </button>

        `;

    }


    else {

        soru =
            "Spider-Man olmanın en güzel tarafı nedir?";

        cevaplar = `

            <button onclick="spiderCevap(2)">
                🕸️ Ağ atabilmek
            </button>

            <button onclick="spiderCevap(2)">
                🦅 Beşiktaş maçına ağlarla gitmek
            </button>

            <button onclick="spiderCevap(2)">
                😎 Aşırı havalı olmak
            </button>

            <button onclick="spiderCevap(2)">
                ❤️ Sevgilimi korumak
            </button>

        `;

    }


    document.getElementById("sonuc").innerHTML = `

        <h2>🕷️ SPIDER-MAN TESTİ</h2>

        <p>
            <strong>Soru ${spiderSoru}/5</strong>
        </p>

        <p>${soru}</p>

        ${cevaplar}

    `;

}


function spiderCevap(puan) {

    spiderPuan += puan;

    spiderSoru++;


    if (spiderSoru <= 5) {

        spiderSoruGoster();

    }

    else {

        let sonuc;


        if (spiderPuan >= 9) {

            sonuc = "🕷️ SPIDER-MAN";

        }

        else if (spiderPuan >= 7) {

            sonuc = "🕸️ ÖRÜMCEK ADAYI";

        }

        else {

            sonuc = "🦅 BEŞİKTAŞLI VATANDAŞ";

        }


        document.getElementById("sonuc").innerHTML = `

            <h2>🕷️ TEST TAMAMLANDI</h2>

            <h1>${sonuc}</h1>

            <p>
                Spider-Man puanın:
                <strong>${spiderPuan}/10</strong>
            </p>

            <button onclick="spidermanTesti()">
                🔄 Tekrar Dene
            </button>

        `;

    }

}


// ==========================================
// 🦅 BEŞİKTAŞ TESTİ
// ==========================================

let bjkPuan = 0;
let bjkSoru = 1;


function besiktasTesti() {

    bjkPuan = 0;
    bjkSoru = 1;

    bjkSoruGoster();

}


function bjkSoruGoster() {

    let soru = "";
    let cevaplar = "";


    if (bjkSoru === 1) {

        soru = "Maç günü geldi. İlk ne yaparsın?";

        cevaplar = `

            <button onclick="bjkCevap(2)">
                ⚫⚪ Formayı hazırlarım
            </button>

            <button onclick="bjkCevap(2)">
                📱 Maç saatini kontrol ederim
            </button>

            <button onclick="bjkCevap(2)">
                🦅 Herkese maç olduğunu söylerim
            </button>

            <button onclick="bjkCevap(1)">
                😴 Maçtan önce uyanırım
            </button>

        `;

    }


    else if (bjkSoru === 2) {

        soru = "Beşiktaş gol attı. İlk tepkin?";

        cevaplar = `

            <button onclick="bjkCevap(2)">
                🦅 Bağırırım
            </button>

            <button onclick="bjkCevap(2)">
                📱 Herkese mesaj atarım
            </button>

            <button onclick="bjkCevap(2)">
                🏃 Evde koşarım
            </button>

            <button onclick="bjkCevap(1)">
                😐 Sakin kalırım
            </button>

        `;

    }


    else if (bjkSoru === 3) {

        soru = "Arkadaşın Beşiktaş'a laf attı.";

        cevaplar = `

            <button onclick="bjkCevap(2)">
                🦅 Savunmaya geçerim
            </button>

            <button onclick="bjkCevap(1)">
                😂 Gülüp geçerim
            </button>

            <button onclick="bjkCevap(2)">
                📊 İstatistiklerle cevap veririm
            </button>

            <button onclick="bjkCevap(2)">
                🏃 Arkadaşlığı gözden geçiririm
            </button>

        `;

    }


    else if (bjkSoru === 4) {

        soru =
            "Sevgilin maç sırasında mesaj attı ama Beşiktaş atağa kalkıyor.";

        cevaplar = `

            <button onclick="bjkCevap(1)">
                ❤️ Mesaja hemen cevap veririm
            </button>

            <button onclick="bjkCevap(2)">
                🦅 Önce atağı izlerim
            </button>

            <button onclick="bjkCevap(1)">
                📱 Maç bitince yazarım
            </button>

            <button onclick="bjkCevap(2)">
                😭 İkisini aynı anda yapmaya çalışırım
            </button>

        `;

    }


    else {

        soru =
            "Beşiktaşlı olmanın en güzel tarafı nedir?";

        cevaplar = `

            <button onclick="bjkCevap(2)">
                🦅 Siyah-beyaz renkler
            </button>

            <button onclick="bjkCevap(2)">
                🏟️ Maç atmosferi
            </button>

            <button onclick="bjkCevap(2)">
                🖤 Her koşulda takımın yanında olmak
            </button>

            <button onclick="bjkCevap(2)">
                😂 Bu sene bizim sene
            </button>

        `;

    }


    document.getElementById("sonuc").innerHTML = `

        <h2>🦅 BEŞİKTAŞ TESTİ</h2>

        <p>
            <strong>Soru ${bjkSoru}/5</strong>
        </p>

        <p>${soru}</p>

        ${cevaplar}

    `;

}


function bjkCevap(puan) {

    bjkPuan += puan;

    bjkSoru++;


    if (bjkSoru <= 5) {

        bjkSoruGoster();

    }

    else {

        let sonuc;


        if (bjkPuan >= 9) {

            sonuc = "🦅 ÇARŞI SEVİYESİ";

        }

        else if (bjkPuan >= 7) {

            sonuc = "⚫⚪ GİZLİ BEŞİKTAŞLI";

        }

        else {

            sonuc = "🏟️ MAÇ GÜNÜ İNSANI";

        }


        document.getElementById("sonuc").innerHTML = `

            <h2>🦅 TEST TAMAMLANDI</h2>

            <h1>${sonuc}</h1>

            <p>
                Beşiktaşlılık puanın:
                <strong>${bjkPuan}/10</strong>
            </p>

            <button onclick="besiktasTesti()">
                🔄 Tekrar Dene
            </button>

        `;

    }

}


// ==========================================
// 💼 BEYAZ YAKA TESTİ
// ==========================================

let beyazPuan = 0;
let beyazSoru = 1;


function kurumsalTest() {

    beyazPuan = 0;
    beyazSoru = 1;

    beyazSoruGoster();

}


function beyazSoruGoster() {

    let soru = "";
    let cevaplar = "";


    if (beyazSoru === 1) {

        soru =
            "Saat 07.58. Mesain 08.00'de başlıyor. Ne yaparsın?";

        cevaplar = `

            <button onclick="beyazCevap(2)">
                💻 Bilgisayarımı açarım
            </button>

            <button onclick="beyazCevap(1)">
                ☕ Kahvemi hazırlarım
            </button>

            <button onclick="beyazCevap(3)">
                👑 Zaten evden çalışıyorum
            </button>

            <button onclick="beyazCevap(2)">
                😴 Biraz daha uyurum
            </button>

        `;

    }


    else if (beyazSoru === 2) {

        soru =
            "Saat 17.00 oldu. Ne yaparsın?";

        cevaplar = `

            <button onclick="beyazCevap(3)">
                🏃 Bilgisayarı kapatırım
            </button>

            <button onclick="beyazCevap(1)">
                📧 Son bir maile bakarım
            </button>

            <button onclick="beyazCevap(2)">
                ☕ Biraz daha otururum
            </button>

            <button onclick="beyazCevap(3)">
                🕊️ ÖZGÜRLÜK!
            </button>

        `;

    }


    else if (beyazSoru === 3) {

        soru =
            "DHL'de finans uzmanısın. Önünde 17 Excel dosyası var.";

        cevaplar = `

            <button onclick="beyazCevap(2)">
                📊 Hepsini incelerim
            </button>

            <button onclick="beyazCevap(2)">
                ☕ Önce kahve
            </button>

            <button onclick="beyazCevap(1)">
                😭 Hayatımı sorgularım
            </button>

            <button onclick="beyazCevap(3)">
                🧠 Finans uzmanı olmanın bedeli
            </button>

        `;

    }


    else if (beyazSoru === 4) {

        soru =
            "Haftada 2 gün ofise gidiyorsun. Geri kalan günler evden.";

        cevaplar = `

            <button onclick="beyazCevap(3)">
                👑 Hibrit Burjuva
            </button>

            <button onclick="beyazCevap(2)">
                🏠 Evden çalışmak güzel
            </button>

            <button onclick="beyazCevap(1)">
                💼 Normal çalışma düzeni
            </button>

            <button onclick="beyazCevap(3)">
                🤑 Ben artık üst sınıftayım
            </button>

        `;

    }


    else {

        soru =
            "İş arkadaşlarının çoğunluğu kadın ve herkesle aran gayet iyi.";

        cevaplar = `

            <button onclick="beyazCevap(2)">
                🤝 Herkesle iyi anlaşırım
            </button>

            <button onclick="beyazCevap(3)">
                😎 Ofisin sosyal kelebeğiyim
            </button>

            <button onclick="beyazCevap(2)">
                💼 Profesyonel ilişki
            </button>

            <button onclick="beyazCevap(3)">
                👑 DHL beni seviyor
            </button>

        `;

    }


    document.getElementById("sonuc").innerHTML = `

        <h2>💼 DHL BEYAZ YAKA TESTİ</h2>

        <p>
            <strong>Soru ${beyazSoru}/5</strong>
        </p>

        <p>${soru}</p>

        ${cevaplar}

    `;

}


function beyazCevap(puan) {

    beyazPuan += puan;

    beyazSoru++;


    if (beyazSoru <= 5) {

        beyazSoruGoster();

    }

    else {

        let sonuc;
        let mesaj;


        if (beyazPuan >= 13) {

            sonuc =
                "👑 İLERİ SEVİYE BURJUVA";

            mesaj =
                "08.00-17.00 mesai, haftada 2 gün ofis ve geri kalan günler evden çalışma... Kurumsal hayatın nimetlerini sonuna kadar kullanıyorsun.";

        }

        else if (beyazPuan >= 10) {

            sonuc =
                "💼 PROFESYONEL BEYAZ YAKA";

            mesaj =
                "Excel, finans, kahve ve toplantılar... Kurumsal hayat seni kabul etmiş.";

        }

        else {

            sonuc =
                "🧑‍💼 ÇALIŞAN VATANDAŞ";

            mesaj =
                "Burjuvalık seviyesine ulaşamadın. Biraz daha hibrit çalışma gerekiyor.";

        }


        document.getElementById("sonuc").innerHTML = `

            <h2>💼 ANALİZ TAMAMLANDI</h2>

            <h1>${sonuc}</h1>

            <p>${mesaj}</p>

            <p>
                Burjuvalık puanı:
                <strong>${beyazPuan}/15</strong>
            </p>

            <button onclick="kurumsalTest()">
                🔄 Tekrar Dene
            </button>

        `;

    }

}


// ==========================================
// 👑 BURJUVALIK ÖLÇER
// ==========================================

function burjuvaOlcer() {

    document.getElementById("sonuc").innerHTML = `

        <h2>👑 BURJUVALIK ÖLÇER</h2>

        <p id="burjuvaMesaj">
            Sistem sosyal statünü hesaplıyor...
        </p>

        <div class="progress">

            <div
                class="progress-bar"
                id="burjuvaBar">
            </div>

        </div>

        <h1 id="burjuvaYuzde">%0</h1>

    `;


    let yuzde = 0;


    let interval = setInterval(function() {

        yuzde += 5;


        document.getElementById("burjuvaBar").style.width =
            yuzde + "%";


        document.getElementById("burjuvaYuzde").innerText =
            "%" + yuzde;


        if (yuzde === 25) {

            document.getElementById("burjuvaMesaj").innerText =
                "💼 Finans uzmanlığı tespit edildi...";

        }


        if (yuzde === 50) {

            document.getElementById("burjuvaMesaj").innerText =
                "🏠 Hibrit çalışma algılandı...";

        }


        if (yuzde === 75) {

            document.getElementById("burjuvaMesaj").innerText =
                "👑 Haftada sadece 2 gün ofis...";

        }


        if (yuzde >= 100) {

            clearInterval(interval);


            setTimeout(function() {

                document.getElementById("sonuc").innerHTML = `

                    <h2>👑 SONUÇ</h2>

                    <h1>%97 BURJUVA</h1>

                    <p>
                        Haftada 2 gün ofis,
                        3 gün evden çalışma,
                        08.00-17.00 mesai...
                    </p>

                    <h2>
                        👑 HİBRİT BURJUVA
                    </h2>

                `;

            }, 500);

        }

    }, 100);

}


// ==========================================
// 🧠 BEYİN TARAMASI
// ==========================================

function beyinTaramasi() {

    document.getElementById("sonuc").innerHTML = `

        <h2>🧠 BEYİN TARAMASI</h2>

        <p id="taramaMetni">
            Sistem hazırlanıyor...
        </p>

        <h1 id="yuzde">%0</h1>

    `;


    let yuzde = 0;


    let tarama = setInterval(function() {

        yuzde += 10;


        document.getElementById("yuzde").innerText =
            "%" + yuzde;


        if (yuzde === 20) {

            document.getElementById("taramaMetni").innerText =
                "💼 Finans uzmanlığı taranıyor...";

        }


        if (yuzde === 40) {

            document.getElementById("taramaMetni").innerText =
                "🦅 Beşiktaş seviyesi ölçülüyor...";

        }


        if (yuzde === 60) {

            document.getElementById("taramaMetni").innerText =
                "🕷️ Spider-Man enerjisi aranıyor...";

        }


        if (yuzde === 80) {

            document.getElementById("taramaMetni").innerText =
                "❤️ Sevgili faktörü inceleniyor...";

        }


        if (yuzde >= 100) {

            clearInterval(tarama);

            beyinSonucu();

        }

    }, 250);

}


function beyinSonucu() {

    let burjuva =
        Math.floor(Math.random() * 21) + 70;

    let besiktas =
        Math.floor(Math.random() * 16) + 80;

    let spider =
        Math.floor(Math.random() * 31) + 50;

    let sevgili =
        Math.floor(Math.random() * 21) + 75;


    let mesajlar = [

        "💼 İleri seviye beyaz yakalık tespit edildi.",

        "🦅 Beşiktaş seviyesi beklenenden yüksek.",

        "🕷️ Spider-Man enerjisi normal sınırların üzerinde.",

        "❤️ Sevgili faktörü beklenenden yüksek.",

        "🏠 Evden çalışma sevgisi tehlikeli seviyede.",

        "👑 Hibrit burjuvalık kesinleşti.",

        "😭 UHU ile duvara tırmanma geçmişi hâlâ sistemde kayıtlı."

    ];


    let mesaj =
        mesajlar[
            Math.floor(Math.random() * mesajlar.length)
        ];


    document.getElementById("sonuc").innerHTML = `

        <h2>🧠 DENEK RAPORU</h2>

        <p>
            Analiz tamamlandı.
        </p>

        <hr>


        <p>
            💼 Burjuvalık:
            <strong>%${burjuva}</strong>
        </p>

        <div class="progress">

            <div
                class="progress-bar"
                style="width:${burjuva}%">
            </div>

        </div>


        <p>
            🦅 Beşiktaşlılık:
            <strong>%${besiktas}</strong>
        </p>

        <div class="progress">

            <div
                class="progress-bar"
                style="width:${besiktas}%">
            </div>

        </div>


        <p>
            🕷️ Spider-Man:
            <strong>%${spider}</strong>
        </p>

        <div class="progress">

            <div
                class="progress-bar"
                style="width:${spider}%">
            </div>

        </div>


        <p>
            ❤️ Sevgili faktörü:
            <strong>%${sevgili}</strong>
        </p>

        <div class="progress">

            <div
                class="progress-bar"
                style="width:${sevgili}%">
            </div>

        </div>


        <hr>


        <p>
            <strong>🤖 SİSTEM YORUMU</strong>
        </p>

        <p>
            ${mesaj}
        </p>


        <button onclick="beyinTaramasi()">
            🧠 Tekrar Tara
        </button>

    `;

}


// ==========================================
// 🎮 ÖRÜMCEĞİ YAKALA
// ==========================================

let oyunSkoru = 0;

let oyunSuresi = 10;

let oyunInterval = null;

let hedefHareketInterval = null;


function miniOyun() {

    clearInterval(oyunInterval);

    clearInterval(hedefHareketInterval);


    oyunSkoru = 0;

    oyunSuresi = 10;


    document.getElementById("sonuc").innerHTML = `

        <h2>🎮 ÖRÜMCEĞİ YAKALA!</h2>

        <p>
            10 saniyede mümkün olduğunca çok
            🕷️ yakala!
        </p>

        <p id="oyunSkor">
            Skor: 0
        </p>

        <p id="oyunSure">
            Süre: 10
        </p>


        <div id="oyunAlani">

            <div
                id="oyunHedefi"
                onclick="hedefeTiklandi()">

                🕷️

            </div>

        </div>


        <button onclick="miniOyun()">
            🔄 Yeniden Başlat
        </button>

    `;


    hedefYerlestir();


    oyunInterval = setInterval(function() {

        oyunSuresi--;


        let sure =
            document.getElementById("oyunSure");


        if (sure) {

            sure.innerText =
                "Süre: " + oyunSuresi;

        }


        if (oyunSuresi <= 0) {

            clearInterval(oyunInterval);

            clearInterval(hedefHareketInterval);

            oyunBitti();

        }

    }, 1000);


    hedefHareketInterval = setInterval(function() {

        if (oyunSuresi > 0) {

            hedefYerlestir();

        }

    }, 1000);

}


function hedefYerlestir() {

    let hedef =
        document.getElementById("oyunHedefi");


    let alan =
        document.getElementById("oyunAlani");


    if (!hedef || !alan) {

        return;

    }


    let maxX =
        alan.clientWidth - hedef.offsetWidth;


    let maxY =
        alan.clientHeight - hedef.offsetHeight;


    let x =
        Math.floor(
            Math.random() *
            Math.max(maxX, 1)
        );


    let y =
        Math.floor(
            Math.random() *
            Math.max(maxY, 1)
        );


    hedef.style.left =
        x + "px";


    hedef.style.top =
        y + "px";

}


function hedefeTiklandi() {

    if (oyunSuresi <= 0) {

        return;

    }


    oyunSkoru++;


    let skor =
        document.getElementById("oyunSkor");


    if (skor) {

        skor.innerText =
            "Skor: " + oyunSkoru;

    }


    hedefYerlestir();

}


function oyunBitti() {

    clearInterval(oyunInterval);

    clearInterval(hedefHareketInterval);


    let sonuc;


    if (oyunSkoru >= 15) {

        sonuc =
            "🦅 BEŞİKTAŞLI SPIDER-MAN";

    }

    else if (oyunSkoru >= 10) {

        sonuc =
            "🕷️ GERÇEK SPIDER-MAN";

    }

    else if (oyunSkoru >= 5) {

        sonuc =
            "🕸️ ÖRÜMCEK ADAYI";

    }

    else {

        sonuc =
            "😭 UHU İLE DEVAM";

    }


    document.getElementById("sonuc").innerHTML = `

        <h2>🎮 OYUN BİTTİ!</h2>

        <h1>${sonuc}</h1>

        <p>
            Skorun:
            <strong>${oyunSkoru}</strong>
        </p>

        <button onclick="miniOyun()">
            🔄 Tekrar Oyna
        </button>

    `;

}


// ==========================================
// 🔐 GİZLİ GÖREV
// ==========================================

let bjkKacis = 0;


function gizliGorev() {

    bjkKacis = 0;


    document.getElementById("sonuc").innerHTML = `

        <h2>🔐 GİZLİ GÖREV</h2>

        <p>
            Çok önemli bir karar vermen gerekiyor.
        </p>

        <h3>
            🦅 Beşiktaş mı, ❤️ sevgilin mi?
        </h3>


        <div id="kararAlani">

            <button
                id="bjkButon"
                onclick="bjkKac()">

                🦅 BEŞİKTAŞ

            </button>


            <button
                id="sevgiliButon"
                onclick="gizliCevap('sevgili')">

                ❤️ SEVGİLİ

            </button>

        </div>


        <p id="kacisMesaji">
            Birini seç...
        </p>

    `;

}


function bjkKac() {

    bjkKacis++;


    const buton =
        document.getElementById("bjkButon");


    const alan =
        document.getElementById("kararAlani");


    const mesaj =
        document.getElementById("kacisMesaji");


    if (!buton || !alan) {

        return;

    }


    if (bjkKacis === 1) {

        mesaj.innerText =
            "🤨 Emin misin?";

    }

    else if (bjkKacis === 2) {

        mesaj.innerText =
            "😂 O buton artık sana güvenmiyor.";

    }

    else if (bjkKacis === 3) {

        mesaj.innerText =
            "🚨 BEŞİKTAŞ BUTONU KAÇIYOR!";

    }

    else if (bjkKacis === 4) {

        mesaj.innerText =
            "😭 Bırak artık, sevgilini seç.";

    }

    else {

        mesaj.innerText =
            "💀 Bu butonu yakalayamayacaksın.";

    }


    let maxX =
        Math.max(
            alan.clientWidth -
            buton.offsetWidth,
            0
        );


    let maxY =
        Math.max(
            alan.clientHeight -
            buton.offsetHeight,
            0
        );


    let x =
        Math.random() * maxX;


    let y =
        Math.random() * maxY;


    buton.style.position =
        "absolute";


    buton.style.left =
        x + "px";


    buton.style.top =
        y + "px";


    if (bjkKacis >= 4) {

        buton.style.transform =
            "scale(0.85)";

    }

}


function gizliCevap(cevap) {

    if (cevap === "sevgili") {

        document.getElementById("sonuc").innerHTML = `

            <h2>✅ DOĞRU CEVAP</h2>

            <h1>
                ❤️ GÖREV TAMAMLANDI
            </h1>

            <p>
                Sistem sonunda doğru kararı verdirdi. 😂
            </p>

            <p>
                🦅 Beşiktaş seviliyor.
            </p>

            <p>
                🕷️ Spider-Man seviliyor.
            </p>

            <p>
                Ama...
            </p>

            <h2>
                ❤️ SEVGİLİ KAZANDI
            </h2>

            <p>
                Beşiktaş butonu bile kaçamadı.
            </p>

        `;

    }

}


// ==========================================
// 📁 SON DOSYA
// ==========================================

function gercekDosya() {

    document.getElementById("sonuc").innerHTML = `

        <h2>
            🔓 TÜM DOSYALAR TAMAMLANDI
        </h2>

        <p>
            Denek başarıyla incelendi.
        </p>

        <p>🕷️ Spider-Man testi ✅</p>

        <p>🦅 Beşiktaş testi ✅</p>

        <p>💼 Beyaz yaka analizi ✅</p>

        <p>👑 Burjuvalık seviyesi ✅</p>

        <p>🧠 Beyin taraması ✅</p>

        <p>🎮 Mini oyun ✅</p>

        <hr>


        <button onclick="gercekMesaj()">
            📁 SON DOSYAYI AÇ
        </button>

    `;

}


// ==========================================
// ❤️ GERÇEK MESAJ
// ==========================================

function gercekMesaj() {

    document.getElementById("sonuc").innerHTML = `

        <h2>
            ❤️ GERÇEK RAPOR
        </h2>


        <p>
            <strong>Bu site Şükrü Ahmet Çömlekçioğlu'nun yüzünü güldürme amacıyla yapılmıştır!</strong>
        </p>


        <p>
           Amatörce hazırlanmıştır ve devamı gelecektir. Beklemede ve sevgiyle kalınız❤️
        </p>

        <br>


        <h2>
            ❤️ Dünyanın en burjuva sevgilisi iyi ki varsın. Seni çok seviyorum.
        </h2>

    `;

}