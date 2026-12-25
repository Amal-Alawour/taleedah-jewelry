// ==========================================
// تخصيص القطعة وشهادة الأصالة (تليدة)
// ==========================================
const TALEEDAH_PRODUCTS = {
    jed: {
        ar: 'قلادة نواة جدة', en: 'Jeddah Date Pit Pendant', code: 'JED-001', chain: true,
        stonesAr: 'عين النمر الطبيعي (كابوشون) مع زركونيا بيضاء وخضراء', stonesEn: "Natural Tiger's Eye cabochon with white & green cubic zirconia",
        inspoAr: 'نواة التمر والرواشين الحجازية', inspoEn: 'Date pit & Hijazi Rawasheen',
        imgSilver: 'images/jeddah-date-pit-silver.jpg', imgGold: 'images/jeddah-date-pit.jpg'
    },
    natural: {
        ar: 'قلادة الجوهر الطبيعي', en: 'Natural Core Pendant', code: 'JED-N01', chain: true,
        stonesAr: 'سترين طبيعي مع زركونيا خضراء', stonesEn: 'Natural citrine with green cubic zirconia',
        inspoAr: 'نواة التمر وورق السدر', inspoEn: 'Date pit & Sidr leaves',
        imgSilver: 'images/natural-core-silver.jpg', imgGold: 'images/natural-core.jpg'
    },
    rawashin: {
        ar: 'قلادة الرواشين المتحركة', en: 'Rawashin Interactive Pendant', code: 'JED-R01', chain: true,
        stonesAr: 'عقيق أحمر طبيعي مع حلقة زركونيا', stonesEn: 'Natural carnelian with a cubic zirconia ring',
        inspoAr: 'نقوش الرواشين الحجازية، بوجهين للارتداء', inspoEn: 'Hijazi Rawasheen patterns, reversible',
        imgSilver: 'images/natural-core-silver.jpg', imgGold: 'images/natural-core.jpg'
    },
    khawlani: {
        ar: 'قلادة البن الخولاني', en: 'Khawlani Coffee Pendant', code: 'JED-K01', chain: true,
        stonesAr: 'عقيق أحمر وسترين طبيعي مع زركونيا خضراء', stonesEn: 'Natural carnelian & citrine with green cubic zirconia',
        inspoAr: 'حبات وأغصان البن الخولاني', inspoEn: 'Khawlani coffee beans & branches',
        imgSilver: 'images/taleedah-heritage-silver.jpg', imgGold: 'images/taleedah-heritage.jpg'
    },
    dateseed: {
        ar: 'قلادة نواة التمر', en: 'Date Seed Pendant', code: 'JED-D01', chain: true,
        stonesAr: 'عين النمر الطبيعي مع زركونيا بيضاء', stonesEn: "Natural Tiger's Eye with white cubic zirconia",
        inspoAr: 'شكل نواة التمر وخطّها', inspoEn: 'The date seed form & groove',
        imgSilver: 'images/taleedah-heritage-silver.jpg', imgGold: 'images/taleedah-heritage.jpg'
    },
    sidr: {
        ar: 'قلادة السدر', en: 'Sidr Pendant', code: 'JED-S01', chain: true,
        stonesAr: 'أوراق بمينا خضراء، مع لؤلؤة مياه عذبة وزركونيا', stonesEn: 'Green enamel leaves, freshwater pearl & cubic zirconia',
        inspoAr: 'أوراق شجرة السدر', inspoEn: 'Sidr tree leaves',
        imgSilver: 'images/taleedah-heritage-silver.jpg', imgGold: 'images/taleedah-heritage.jpg'
    },
    'watch-charms': {
        ar: 'تعليقات ساعات أبل (تعليقات فقط)', en: 'Apple Watch Charms (Charms Only)', code: 'TLD-W01', chain: false,
        stonesAr: 'أحجار مختارة ولمسات دقيقة', stonesEn: 'Selected stones & fine accents',
        inspoAr: 'الرواشين الحجازية والبذور', inspoEn: 'Hijazi Rawasheen & seeds',
        imgSilver: 'images/ساعات.jpeg', imgGold: 'images/ساعات.jpeg'
    }
};

const TALEEDAH_METALS = {
    'silver':      { ar: 'فضة إسترليني', en: 'Sterling Silver' },
    'silver-gold': { ar: 'فضة مطلية بالذهب', en: 'Gold-Plated Silver' }
};

const TALEEDAH_CHAIN_TYPES = {
    'silver-chain':      { ar: 'سلسلة فضة إسترليني', en: 'Sterling Silver Chain' },
    'gold-plated-chain': { ar: 'سلسلة فضة مطلية بالذهب', en: 'Gold-Plated Silver Chain' },
    'pearl-strand':      { ar: 'سلسلة لؤلؤ', en: 'Pearl Strand' }
};

const CHAIN_HINTS = {
    '40':   { ar: 'قصيرة، تستقر عند قاعدة الرقبة (تشوكر خفيف)', en: 'Short, sits at the base of the neck' },
    '45':   { ar: 'الطول الأكثر طلباً، تستقر فوق عظمة الترقوة', en: 'Most popular, rests at the collarbone' },
    '50':   { ar: 'تنزل تحت الترقوة بقليل، مناسبة للياقات المفتوحة', en: 'Just below the collarbone, ideal for open necklines' },
    '55':   { ar: 'تستقر أعلى الصدر، مناسبة فوق العباية', en: 'Rests on the upper chest, great over an abaya' },
    '60':   { ar: 'طويلة، مناسبة للطبقات وفوق الملابس الشتوية', en: 'Long, perfect for layering' },
    'none': { ar: 'بدون سلسلة', en: 'Without chain' }
};

const certSerial = 'TLD-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));

function certLang() {
    const selLang = document.getElementById('langSelect')?.value;
    if (selLang === 'en' || selLang === 'ar') return selLang;
    return (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'en' : 'ar';
}

function getChecked(name, fallback = null) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : fallback;
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
}

function updateNeckGuide(selectedLength, lang = certLang()) {
    const lengths = ['40', '45', '50', '55', '60'];
    lengths.forEach(len => {
        const path = document.getElementById('g' + len);
        if (!path) return;
        const isSelected = Boolean(selectedLength) && String(len) === String(selectedLength);
        path.classList.toggle('active', isSelected);
        path.style.stroke = isSelected ? '#D4AF37' : '#e3dccd';
        path.style.strokeWidth = isSelected ? '4' : '2';
        path.setAttribute('stroke', isSelected ? '#D4AF37' : '#e3dccd');
        path.setAttribute('stroke-width', isSelected ? '4' : '2');
    });

    const hintEl = document.getElementById('lengthHint');
    if (hintEl && selectedLength) {
        hintEl.textContent = CHAIN_HINTS[selectedLength]?.[lang] || '';
    }
}

function updatePiecePreview(productKey, metalKey, lang) {
    const p = TALEEDAH_PRODUCTS[productKey] || TALEEDAH_PRODUCTS.jed;
    const isSilver = metalKey === 'silver';
    const img = document.getElementById('piecePreviewImg');
    if (img) img.src = isSilver ? p.imgSilver : p.imgGold;

    const cap = document.getElementById('piecePreviewCap');
    if (cap) {
        cap.textContent = isSilver
            ? (lang === 'en' ? 'Shown in sterling silver' : 'معروضة بفضة إسترليني')
            : (lang === 'en' ? 'Shown in gold-plated silver' : 'معروضة بفضة مطلية بالذهب');
    }
}

function updateCertificate() {
    try {
        const lang = certLang();
        const productSelect = document.getElementById('productSelect');
        const productKey = (productSelect && TALEEDAH_PRODUCTS[productSelect.value]) ? productSelect.value : 'jed';
        const p = TALEEDAH_PRODUCTS[productKey] || TALEEDAH_PRODUCTS.jed;

        const metalKey = getChecked('metal', 'silver');
        const metal = TALEEDAH_METALS[metalKey] || TALEEDAH_METALS.silver;
        const chain = getChecked('chain', '45');
        const chainTypeKey = getChecked('chainType', 'silver-chain');
        const chainType = TALEEDAH_CHAIN_TYPES[chainTypeKey] || TALEEDAH_CHAIN_TYPES['silver-chain'];
        const charmCount = getChecked('charmCount', '1');

        const nameAr = (document.getElementById('certNameAr')?.value || '').trim();
        const nameEn = (document.getElementById('certNameEn')?.value || '').trim();
        const isGift = Boolean(document.getElementById('isGift')?.checked);
        const giftInput = document.getElementById('giftFrom');
        if (giftInput) {
            giftInput.style.display = isGift ? 'block' : 'none';
            if (!isGift) giftInput.value = '';
        }
        const giftFrom = isGift ? (giftInput?.value || '').trim() : '';

        const cName = document.getElementById('cName');
        const cNameEn = document.getElementById('cNameEn');
        const cGift = document.getElementById('cGift');
        const cVoiceFor = document.getElementById('cVoiceFor');

        if (cName) cName.textContent = nameAr || (nameEn ? '' : 'اسم العميلة');
        if (cNameEn) cNameEn.textContent = nameEn || (nameAr ? '' : 'Customer Name');
        if (cGift) {
            cGift.textContent = isGift
                ? (giftFrom ? `هدية من ${giftFrom}` : 'هدية بكل حب · A gift with love')
                : '';
        }
        if (cVoiceFor) {
            cVoiceFor.textContent = nameAr ? `رسالة خاصة باسم ${nameAr}` : 'رسالة خاصة باسمكِ';
        }

        setHtml('cPiece', `${escapeHtml(p.ar)} — ${escapeHtml(p.code)}<small>${escapeHtml(p.en)}</small>`);
        setHtml('cMetal', `${escapeHtml(metal.ar)}<small>${escapeHtml(metal.en)}</small>`);
        setHtml('cStones', `${escapeHtml(p.stonesAr)}<small>${escapeHtml(p.stonesEn)}</small>`);
        setHtml('cInspo', `${escapeHtml(p.inspoAr)}<small>${escapeHtml(p.inspoEn)}</small>`);

        const chainGroup = document.getElementById('chainGroup');
        const chainRow = document.getElementById('cChainRow');
        const charmsRow = document.getElementById('cCharmsRow');

        if (p.chain) {
            chainGroup?.classList.remove('chain-disabled');
            if (chainRow) chainRow.style.display = '';
            const chainPart = chain === 'none' ? 'بدون سلسلة' : `${chain} سم`;
            const chainPartEn = chain === 'none' ? 'Without chain' : `${chain} cm`;
            setHtml('cChain', `${escapeHtml(chainPart)} · ${escapeHtml(chainType.ar)}<small>${escapeHtml(chainPartEn)} · ${escapeHtml(chainType.en)}</small>`);

            if (charmsRow) charmsRow.style.display = '';
            setHtml('cCharms', `${escapeHtml(charmCount)} <small>${escapeHtml(charmCount)} charm(s)</small>`);

            updateNeckGuide(chain === 'none' ? null : chain, lang);
        } else {
            chainGroup?.classList.add('chain-disabled');
            if (chainRow) chainRow.style.display = 'none';
            if (charmsRow) charmsRow.style.display = 'none';
            updateNeckGuide(null, lang);
            const hintEl = document.getElementById('lengthHint');
            if (hintEl) hintEl.textContent = lang === 'en' ? 'Not applicable.' : 'لا ينطبق.';
        }

        const cSerial = document.getElementById('cSerial');
        const cDate = document.getElementById('cDate');
        if (cSerial && !cSerial.textContent) cSerial.textContent = certSerial;
        if (cDate) {
            cDate.dir = lang === 'en' ? 'ltr' : 'rtl';
            cDate.textContent = new Date().toLocaleDateString(
                lang === 'en' ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn',
                { year: 'numeric', month: 'long', day: 'numeric' }
            );
        }

        updatePiecePreview(productKey, metalKey, lang);
        updateOrderSummary(p, metal, chain, chainType, charmCount, nameAr || nameEn);
    } catch (e) {
        console.error('updateCertificate error:', e);
    }
}

function updateOrderSummary(p, metal, chain, chainType, charmCount, certName) {
    const box = document.getElementById('orderSummary');
    if (!box) return;

    const en = certLang() === 'en';
    const chainText = chain === 'none' ? (en ? 'Without chain' : 'بدون سلسلة') : `${chain} ${en ? 'cm' : 'سم'}`;
    const chainLine = p.chain
        ? `<br><b>${en ? 'Chain' : 'السلسلة'}:</b> ${escapeHtml(chainText)} (${escapeHtml(en ? chainType.en : chainType.ar)}) · <b>${en ? 'Charms' : 'التعليقات'}:</b> ${escapeHtml(charmCount)}`
        : '';
    const nameLine = certName ? `<br><b>${en ? 'Certificate name' : 'الاسم على الشهادة'}:</b> ${escapeHtml(certName)}` : '';

    box.innerHTML = `<b>${en ? 'Your selection' : 'اختياركِ'}:</b> ${escapeHtml(en ? p.en : p.ar)} (${escapeHtml(p.code)})
        <br><b>${en ? 'Metal' : 'المعدن'}:</b> ${escapeHtml(en ? metal.en : metal.ar)}${chainLine}${nameLine}
        <br><a href="#customize">${en ? 'Edit selection' : 'تعديل الاختيار'}</a>`;

    const nameInput = document.getElementById('nameInput');
    if (nameInput && certName && !nameInput.dataset.touched) nameInput.value = certName;
}

function selectProduct(key) {
    const sel = document.getElementById('productSelect');
    if (sel && TALEEDAH_PRODUCTS[key]) {
        sel.value = key;
        updateCertificate();
    }
}

function filterShowcase(category, btnEl) {
    const cards = document.querySelectorAll('#products .product-item');
    cards.forEach(card => {
        const cardCat = card.getAttribute('data-category') || 'heritage';
        const show = category === 'all' || cardCat === category;
        card.style.display = show ? '' : 'none';
    });

    document.querySelectorAll('.showcase-filters .filter-btn').forEach(b => {
        b.classList.toggle('active', b === btnEl);
    });
}

function getCustomizationData() {
    const productKey = document.getElementById('productSelect')?.value || 'jed';
    const p = TALEEDAH_PRODUCTS[productKey] || TALEEDAH_PRODUCTS.jed;
    const metalKey = getChecked('metal', 'silver');
    const chain = getChecked('chain', '45');
    const chainTypeKey = getChecked('chainType', 'silver-chain');
    const charmCount = getChecked('charmCount', '1');

    return {
        piece: `${p.ar} (${p.code})`,
        metal: TALEEDAH_METALS[metalKey]?.ar || 'فضة إسترليني',
        chain: p.chain ? (chain === 'none' ? 'بدون سلسلة' : `${chain} سم`) : 'لا ينطبق',
        chainType: p.chain ? (TALEEDAH_CHAIN_TYPES[chainTypeKey]?.ar || 'سلسلة فضة إسترليني') : 'لا ينطبق',
        charmCount: p.chain ? charmCount : 'لا ينطبق',
        certificateNameAr: (document.getElementById('certNameAr')?.value || '').trim(),
        certificateNameEn: (document.getElementById('certNameEn')?.value || '').trim(),
        gift: document.getElementById('isGift')?.checked
            ? ((document.getElementById('giftFrom')?.value || '').trim() || 'نعم')
            : 'لا'
    };
}

// ==========================================
// ربط خدمة عملاء تليد عبر Worker آمن
// ==========================================
async function sendTaleedMessage(userMessage) {
    const response = await fetch('https://YOUR-WORKER-URL/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
    });

    if (!response.ok) throw new Error('تعذر الاتصال بالمساعد حالياً');
    const data = await response.json();
    if (!data || typeof data.reply !== 'string') {
        throw new Error('لم يتم استلام رد صالح من المساعد');
    }
    return data.reply;
}

document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    if (nameInput) nameInput.addEventListener('input', () => { nameInput.dataset.touched = '1'; });

    document.querySelectorAll('input[name="metal"], input[name="chain"], input[name="chainType"], input[name="charmCount"], #productSelect, #certNameAr, #certNameEn, #isGift, #giftFrom')
        .forEach(el => {
            el.addEventListener('change', updateCertificate);
            if (el.tagName === 'INPUT' && el.type === 'text') el.addEventListener('input', updateCertificate);
        });

    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.addEventListener('change', () => {
            const en = langSelect.value === 'en';
            const certNameAr = document.getElementById('certNameAr');
            const giftFrom = document.getElementById('giftFrom');
            if (certNameAr) certNameAr.placeholder = en ? 'Name in Arabic' : 'الاسم بالعربية';
            if (giftFrom) giftFrom.placeholder = en ? 'Gift from (optional)' : 'مُهداة من (اختياري)';
            document.querySelectorAll('#productSelect optgroup').forEach(g => {
                const label = g.getAttribute(en ? 'data-en-label' : 'data-ar-label');
                if (label) g.label = label;
            });
            updateCertificate();
        });
    }

    const chatToggle = document.getElementById('chat-toggle-btn');
    const chatClose = document.getElementById('chat-close-btn');
    const chatWindow = document.getElementById('chat-window');

    if (chatToggle && chatClose && chatWindow) {
        chatWindow.classList.remove('open', 'is-open');
        chatWindow.hidden = true;

        chatToggle.addEventListener('click', () => {
            chatWindow.hidden = false;
            chatWindow.classList.add('open', 'is-open');
            chatToggle.style.display = 'none';
        });
        chatClose.addEventListener('click', () => {
            chatWindow.classList.remove('open', 'is-open');
            chatWindow.hidden = true;
            chatToggle.style.display = 'inline-block';
        });
    }

    const sendBtn = document.getElementById('chat-send-btn');
    const input = document.getElementById('chat-input');
    const messagesBox = document.getElementById('chat-messages');

    async function submitChatMessage() {
        if (!input || !messagesBox) return;
        const text = input.value.trim();
        if (!text) return;

        input.value = '';
        if (sendBtn) sendBtn.disabled = true;

        const userDiv = document.createElement('div');
        userDiv.className = 'user-msg';
        userDiv.textContent = text;
        messagesBox.appendChild(userDiv);

        const botDiv = document.createElement('div');
        botDiv.className = 'bot-msg';
        botDiv.textContent = '...';
        messagesBox.appendChild(botDiv);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        try {
            const reply = await sendTaleedMessage(text);
            botDiv.textContent = reply;
        } catch (err) {
            botDiv.classList.add('error');
            botDiv.textContent = err?.message || 'حدث خطأ غير متوقع';
        } finally {
            if (sendBtn) sendBtn.disabled = false;
            messagesBox.scrollTop = messagesBox.scrollHeight;
        }
    }

    if (sendBtn && input && messagesBox) {
        sendBtn.addEventListener('click', submitChatMessage);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                submitChatMessage();
            }
        });
    }

    updateCertificate();
});
