const AUTHORIZED_SELLER_EMAIL = 'yryskeldisaripov2@gmail.com';

const translations = {
    ky: {
        shopNav: 'Дүкөн',
        shopKicker: 'Сүрөтчү үчүн баардык',
        shopTitle: 'Чийүү жана сүрөт тартуу буюмдары',
        contacts: 'Контакты',
        heroKicker: 'Сүрөт жана чыгармачылык',
        heroTitle: 'Искусство жүрөктөн башталат',
        heroText: 'Жаныңызга жаккан сүрөттөрдү таап, чыгармачылыкка керектүү буюмдарды тандаңыз.',
        viewCollection: 'Коллекцияны көрүү',
        galleryKicker: 'Жаңы эмгектер',
        galleryTitle: 'Сатууга коюлган сүрөттөр',
        customKicker: 'Жеке заказ',
        customTitle: 'Өлчөмүңүзгө жана стилиңизге ылайык эмгек',
        reviews: 'Отзывы',
        reviewName: 'Аты-жөнүңүз',
        rating: 'Баалоо',
        review: 'Сын-пикир',
        sendReview: 'Оставить отзыв',
        ownerBadge: 'Владелец кабинети',
        myArtworks: 'Менин эмгектерим',
        namePlaceholder: 'Аты-жөнүңүз',
        reviewPlaceholder: 'Эмгек жөнүндө пикириңиз'
    },
    ru: {
        shopNav: 'Магазин',
        shopKicker: 'Всё для художника',
        shopTitle: 'Принадлежности для рисования и живописи',
        contacts: 'Контакты',
        heroKicker: 'Искусство и творчество',
        heroTitle: 'Искусство начинается с сердца',
        heroText: 'Найдите картины по душе и выберите материалы для творчества.',
        viewCollection: 'Смотреть коллекцию',
        galleryKicker: 'Новые работы',
        galleryTitle: 'Картины в продаже',
        customKicker: 'Индивидуальный заказ',
        customTitle: 'Картина по вашему размеру и стилю',
        reviews: 'Отзывы',
        reviewName: 'Имя',
        rating: 'Оценка',
        review: 'Комментарий',
        sendReview: 'Оставить отзыв',
        ownerBadge: 'Кабинет владельца',
        myArtworks: 'Мои работы',
        namePlaceholder: 'Ваше имя',
        reviewPlaceholder: 'Ваш отзыв о работе'
    },
    en: {
        shopNav: 'Shop',
        shopKicker: 'Everything for artists',
        shopTitle: 'Drawing and painting supplies',
        contacts: 'Contacts',
        heroKicker: 'Art and creativity',
        heroTitle: 'Art begins in the heart',
        heroText: 'Discover artwork you love and find supplies for your creativity.',
        viewCollection: 'View collection',
        galleryKicker: 'New artworks',
        galleryTitle: 'Paintings for sale',
        customKicker: 'Custom order',
        customTitle: 'Artwork tailored to your size and style',
        reviews: 'Reviews',
        reviewName: 'Name',
        rating: 'Rating',
        review: 'Comment',
        sendReview: 'Leave a review',
        ownerBadge: 'Owner dashboard',
        myArtworks: 'My artworks',
        namePlaceholder: 'Your name',
        reviewPlaceholder: 'Your review of the artwork'
    }
};

function isAuthorizedSellerEmail(email) {
    return typeof email === 'string' &&
        email.trim().toLowerCase() === AUTHORIZED_SELLER_EMAIL;
}

function isAuthorizedSeller(account) {
    return account &&
        account.role === 'employee' &&
        isAuthorizedSellerEmail(account.contact);
}

function toggleMenu() {
    document.querySelector('.nav').classList.toggle('open');
}

function applyLanguage(language) {
    const dictionary = translations[language] || translations.ky;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
        const key = element.dataset.i18n;
        if (dictionary[key]) element.textContent = dictionary[key];
    });
    const textMap = language === 'ru'
        ? {
            '#seller-nav-button': 'Кабинет владельца',
            '#login-nav-button': 'Кабинет',
            '.menu-button': 'Меню',
            '.art-card:nth-child(1) .status': 'Новое',
            '.art-card:nth-child(2) .status': 'Единственное',
            '.art-card:nth-child(3) .status': 'Уникальная работа',
            '.art-card:nth-child(1) h3': 'Утро Ала-Тоо',
            '.art-card:nth-child(2) h3': 'Тишина Иссык-Куля',
            '.art-card:nth-child(3) h3': 'Дневной город',
            '.art-card:nth-child(1) .art-info p': 'Акрил, 60 × 80 см',
            '.art-card:nth-child(2) .art-info p': 'Акварель, 50 × 70 см',
            '.art-card:nth-child(3) .art-info p': 'Масло, 70 × 90 см',
            '.art-card .art-info button:not(.negotiate-button)': 'Купить',
            '.art-card .negotiate-button': 'Договориться',
            'label[for="width"]': 'Ширина (см)',
            'label[for="height"]': 'Высота (см)',
            'label[for="material"]': 'Материал',
            'label[for="delivery-city"]': 'Город доставки',
            'label[for="delivery-address"]': 'Адрес доставки',
            'label[for="delivery-phone"]': 'Номер телефона',
            'button[onclick="calculatePrice()"]': 'Рассчитать цену',
            'button[onclick="saveDeliveryInfo()"]': 'Сохранить данные доставки',
            '#account .kicker': 'Личный кабинет',
            '#account .outline-button': 'Выйти',
            '#buyer-panel article:nth-child(1) span': 'Покупки',
            '#buyer-panel article:nth-child(2) span': 'Избранное',
            '#buyer-panel article:nth-child(3) span': 'В доставке',
            '#employee-panel article:nth-child(1) span': 'Выполненные работы',
            '#employee-panel article:nth-child(2) span': 'Новые запросы',
            '#employee-panel article:nth-child(3) span': 'Размещённые работы',
            '.seller-dashboard .kicker': 'Кабинет владельца',
            '.employee-art-form h3': 'Разместите свою картину на продажу',
            '.employee-art-form p': 'Введите название, цену, автора и загрузите фотографию.',
            'label[for="sell-art-title"]': 'Название картины',
            'label[for="sell-art-author"]': 'Имя автора',
            'label[for="sell-art-price"]': 'Цена',
            'label[for="sell-art-image"]': 'Файл картины',
            '#sell-art-form .primary-button': 'Добавить в галерею',
            '#registration-modal .kicker': 'Новый аккаунт',
            '#registration-title': 'Регистрация',
            'label[for="reg-name"]': 'Имя',
            'label[for="reg-contact"]': 'Gmail адрес',
            'label[for="reg-role"]': 'Роль',
            '#cart-modal .kicker': 'Покупки',
            '#cart-title': 'Корзина (0)',
            '#cart-modal p': 'Корзина пуста.',
            '#cart-modal a': 'Перейти в галерею',
            '#login-modal .kicker': 'Личный кабинет',
            '#login-title': 'Вход',
            'label[for="login-contact"]': 'Gmail адрес',
            '#login-modal .primary-button': 'Войти в кабинет',
            '#login-modal .account-link-button': 'Зарегистрироваться как продавец',
            '#art-modal > .modal-card > .kicker': 'Авторская работа',
            '#art-modal-buy': 'Купить',
            '#art-modal-negotiate': 'Договориться',
            '.art-details div:nth-child(1) span': 'Автор',
            '.art-details div:nth-child(2) span': 'Год',
            '.art-details div:nth-child(3) span': 'Цена',
            '#order-modal .kicker': 'Заказ',
            'label[for="order-name"]': 'Имя',
            'label[for="order-address"]': 'Адрес доставки',
            '#payment-qr-section .kicker': 'Оплата',
            '#payment-qr-section p': 'Откройте QR-код в мобильном банке и переведите сумму покупки.',
            '#payment-qr-section .outline-button': 'Я оплатил(а) — продолжить',
            '#delivery-confirmation .primary-button': 'Оформить заказ',
            'footer p': 'Авторские картины и индивидуальные заказы.'
        }
        : null;

    if (textMap) {
        Object.keys(textMap).forEach(function (selector) {
            document.querySelectorAll(selector).forEach(function (element) {
                element.textContent = textMap[selector];
            });
        });
    }

    const russianPlaceholders = language === 'ru'
        ? {
            width: '50',
            height: '70',
            'delivery-city': 'Бишкек',
            'delivery-address': 'Улица, дом, квартира',
            'delivery-phone': '+996 ___ ___ ___',
            'sell-art-title': 'Например: Летняя долина',
            'sell-art-author': 'Ваше имя',
            'sell-art-price': 'Например: 12500',
            'reg-name': 'Ваше имя',
            'reg-contact': 'example@gmail.com',
            'login-contact': 'example@gmail.com',
            'order-name': 'Ваше имя',
            'order-address': 'Город и адрес'
        }
        : null;
    if (russianPlaceholders) {
        Object.keys(russianPlaceholders).forEach(function (id) {
            const element = document.getElementById(id);
            if (element) element.placeholder = russianPlaceholders[id];
        });
        const material = document.getElementById('material');
        if (material) {
            material.options[0].text = 'Акварель';
            material.options[1].text = 'Акрил';
            material.options[2].text = 'Масло';
        }
        const role = document.getElementById('reg-role');
        if (role) {
            role.options[0].text = 'Покупатель';
            role.options[1].text = 'Продавец';
        }
        const accountTitle = document.getElementById('account-title');
        if (accountTitle && accountTitle.textContent.indexOf('Кош келиңиз') !== -1) {
            accountTitle.textContent = 'Добро пожаловать';
        }
    }
    const nameInput = document.getElementById('review-name');
    const reviewInput = document.getElementById('review-text');
    if (nameInput) nameInput.placeholder = dictionary.namePlaceholder;
    if (reviewInput) reviewInput.placeholder = dictionary.reviewPlaceholder;
    localStorage.setItem('artlineLanguage', language);
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.style.display = 'flex';
    const firstInput = modal.querySelector('input');
    if (firstInput) firstInput.focus();
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = 'none';
}

document.querySelectorAll('.modal').forEach(function (modal) {
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(function (modal) {
            modal.style.display = 'none';
        });
    }
});

function calculatePrice() {
    const width = Number(document.getElementById('width').value);
    const height = Number(document.getElementById('height').value);
    const material = Number(document.getElementById('material').value);
    const result = document.getElementById('price-result');

    if (width <= 0 || height <= 0) {
        result.style.color = '#b44c31';
        result.textContent = 'Сураныч, өлчөмдөрдү толтуруңуз.';
        return;
    }

    const area = width * height;
    const price = Math.round((area * 0.6 + 4500) * material);
    result.style.color = '#39775f';
    result.textContent = 'Сунушталган баа: ' + price.toLocaleString('ky-KG') + ' сом';
}

function saveDeliveryInfo() {
    const city = document.getElementById('delivery-city').value.trim();
    const address = document.getElementById('delivery-address').value.trim();
    const phone = document.getElementById('delivery-phone').value.trim();
    const status = document.getElementById('delivery-status');

    if (!city || !address || !phone) {
        status.style.color = '#b44c31';
        status.textContent = 'Жеткирүү маалыматын толук толтуруңуз.';
        return;
    }

    localStorage.setItem('artlineDelivery', JSON.stringify({
        city: city,
        address: address,
        phone: phone
    }));
    document.getElementById('order-address').value = city + ', ' + address;
    status.style.color = '#39775f';
    status.textContent = 'Жеткирүү маалыматы сакталды.';
}

function loadDeliveryInfo() {
    try {
        const delivery = JSON.parse(localStorage.getItem('artlineDelivery'));
        if (!delivery) return;
        document.getElementById('delivery-city').value = delivery.city || '';
        document.getElementById('delivery-address').value = delivery.address || '';
        document.getElementById('delivery-phone').value = delivery.phone || '';
    } catch (error) {
        return;
    }
}

let selectedArtwork = '';
let selectedPrice = 0;
let selectedReviewArtwork = '';

function openGeneralOrder() {
    prepareOrder('Сүрөт же жеке заказ', 0);
    document.getElementById('order-description').textContent =
        'Өлчөмү, стили жана баасы менен байланышабыз';
}

const shopProducts = [
    { id: 'pencil-set', name: 'Карандаш набору', description: 'Графиттик 12 карандаш', price: 2200, icon: '✏️', image: 'images/graphite-pencils.jpg' },
    { id: 'watercolor-set', name: 'Акварель боёк', description: '24 түстүү профессионал набор', price: 6500, icon: '🎨', image: 'images/watercolor-set.png' },
    { id: 'brush-set', name: 'Щетка набору', description: 'Акварель жана акрил 10 щетка', price: 2800, icon: '🖌️', image: 'images/brush-set.jpg' },
    { id: 'canvas', name: 'Холст', description: 'Каркас холст, 30 × 40 см', price: 950, icon: '🖼️', image: 'images/canvas.jpg' },
    { id: 'oil-set', name: 'Майлуу боёк', description: '12 түстүү майлуу боёк', price: 8900, icon: '🧴', image: 'images/oil-set.jpg' },
    { id: 'sketchbook', name: 'Скетчбук', description: 'Альбом, 50 барак, 160 г/м²', price: 1200, icon: '📒', image: 'images/sketchbook.jpg' }
];

function readCart() {
    try {
        return JSON.parse(localStorage.getItem('artlineCart')) || [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('artlineCart', JSON.stringify(cart));
}

function renderShop() {
    const grid = document.getElementById('shop-grid');
    if (!grid) return;
    const language = localStorage.getItem('artlineLanguage') || 'ky';
    const names = language === 'ru'
        ? ['Набор карандашей', 'Акварельные краски', 'Набор кистей', 'Холст', 'Масляные краски', 'Скетчбук']
        : language === 'en'
            ? ['Pencil set', 'Watercolor set', 'Brush set', 'Canvas', 'Oil paint set', 'Sketchbook']
            : ['Карандаш набору', 'Акварель боёк', 'Щетка набору', 'Холст', 'Майлуу боёк', 'Скетчбук'];

    grid.replaceChildren();
    shopProducts.forEach(function (product, index) {
        const card = document.createElement('article');
        card.className = 'shop-card';
        card.innerHTML =
            '<div class="shop-visual" aria-hidden="true">' +
                (product.image
                    ? '<img src="' + product.image + '" alt="' + escapeHtml(names[index]) + '" class="shop-product-image">'
                    : product.icon) +
            '</div>' +
            '<div class="shop-info">' +
                '<h3>' + escapeHtml(names[index]) + '</h3>' +
                '<p>' + escapeHtml(product.description) + '</p>' +
                '<div class="shop-buy-row">' +
                    '<strong>' + product.price.toLocaleString('ky-KG') + ' сом</strong>' +
                    '<button type="button" data-add-cart="' + product.id + '">' +
                        (language === 'ru' ? 'В корзину' : language === 'en' ? 'Add to cart' : 'Корзинага') +
                    '</button>' +
                '</div>' +
            '</div>';
        grid.appendChild(card);
    });

    grid.querySelectorAll('[data-add-cart]').forEach(function (button) {
        button.addEventListener('click', function () {
            addToCart(button.dataset.addCart);
        });
    });
}

function addToCart(productId) {
    const product = shopProducts.find(function (item) {
        return item.id === productId;
    });
    if (!product) return;
    const cart = readCart();
    cart.push(product);
    saveCart(cart);
    renderCart();
}

function removeCartItem(index) {
    const cart = readCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function renderCart() {
    const cart = readCart();
    const cartCount = document.getElementById('cart-count');
    const cartTitle = document.getElementById('cart-title');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkout = document.getElementById('cart-checkout');
    if (cartCount) cartCount.textContent = String(cart.length);
    if (cartTitle) cartTitle.textContent = 'Корзина (' + cart.length + ')';
    if (!cartItems || !cartTotal) return;

    cartItems.replaceChildren();
    if (!cart.length) {
        cartItems.innerHTML = '<p>Корзинаңыз азыр бош.</p>';
        cartTotal.textContent = '';
        if (checkout) checkout.hidden = true;
        return;
    }

    if (checkout) checkout.hidden = false;
    let total = 0;
    cart.forEach(function (product, index) {
        total += product.price;
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML =
            '<span>' + escapeHtml(product.name) + '</span>' +
            '<strong>' + product.price.toLocaleString('ky-KG') + ' сом</strong>' +
            '<button type="button" aria-label="Өчүрүү" data-remove-cart="' + index + '">×</button>';
        cartItems.appendChild(item);
    });
    cartTotal.textContent = 'Жалпы: ' + total.toLocaleString('ky-KG') + ' сом';

    cartItems.querySelectorAll('[data-remove-cart]').forEach(function (button) {
        button.addEventListener('click', function () {
            removeCartItem(Number(button.dataset.removeCart));
        });
    });
}

function checkoutCart() {
    const cart = readCart();
    if (!cart.length) return;
    const total = cart.reduce(function (sum, product) {
        return sum + product.price;
    }, 0);
    const items = cart.map(function (product) {
        return '- ' + product.name + ': ' + product.price.toLocaleString('ky-KG') + ' сом';
    }).join('\n');
    const message = 'Салам! Мен сүрөтчүлүк товарларын заказ кылдым:\n\n' +
        items + '\n\nЖалпы: ' + total.toLocaleString('ky-KG') + ' сом';
    window.open('https://wa.me/996557506107?text=' + encodeURIComponent(message), '_blank');
}

function openCart() {
    renderCart();
    openModal('cart-modal');
}

function openSellerDashboard() {
    const account = readAccount();
    if (!isAuthorizedSeller(account)) {
        openModal('login-modal');
        return;
    }

    const dashboard = document.getElementById('seller-dashboard');
    dashboard.hidden = false;
    dashboard.scrollIntoView({ behavior: 'smooth' });
}

function startSellerRegistration() {
    const account = readAccount();
    if (account && account.role !== 'employee' &&
        !window.confirm('Бул браузерде башка аккаунт бар. Сатуучу катары катталсаңыз, ал аккаунт алмашат. Улантасызбы?')) {
        return;
    }

    closeModal('login-modal');
    document.getElementById('reg-role').value = 'employee';
    document.getElementById('reg-contact').value = AUTHORIZED_SELLER_EMAIL;
    openModal('registration-modal');
}

function logoutAccount() {
    localStorage.removeItem('artlineAccount');
    document.getElementById('seller-dashboard').hidden = true;
    renderAccount();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prepareOrder(title, price) {
    selectedArtwork = title;
    selectedPrice = price;
    document.getElementById('order-title').textContent = title;
    document.getElementById('order-description').textContent =
        'Баасы: ' + price.toLocaleString('ky-KG') + ' сом';
    document.getElementById('order-status').textContent = '';
    document.getElementById('payment-qr-section').hidden = false;
    document.getElementById('delivery-confirmation').hidden = true;
    document.getElementById('order-address').value = '';
    openModal('order-modal');
}

function markPaymentSent() {
    const name = document.getElementById('order-name').value.trim();
    if (!name) {
        document.getElementById('order-status').style.color = '#b44c31';
        document.getElementById('order-status').textContent =
            'Аты-жөнүңүздү жазыңыз.';
        document.getElementById('order-name').focus();
        return;
    }

    document.getElementById('order-status').style.color = '#39775f';
    document.getElementById('order-status').textContent =
        document.documentElement.lang === 'ru'
            ? 'Оплата автоматически не проверяется. Продавец проверит перевод.'
            : 'Төлөм автоматтык текшерилбейт. Которууну сатуучу текшерет.';
    document.getElementById('payment-qr-section').hidden = true;
    document.getElementById('delivery-confirmation').hidden = false;
    document.getElementById('order-address').focus();
}

document.querySelectorAll('[data-buy-title]').forEach(function (button) {
    button.addEventListener('click', function () {
        prepareOrder(
            button.dataset.buyTitle,
            Number(button.dataset.buyPrice)
        );
    });
});

function openWhatsAppNegotiation(title, price) {
    const phone = '996557506107';
    const message =
        'Салам! Бул эмгек боюнча бааны талашкым келет.\n\n' +
        'Сүрөт: ' + title + '\n' +
        'Көрсөтүлгөн баасы: ' + price.toLocaleString('ky-KG') + ' сом';

    window.location.href =
        'https://web.whatsapp.com/send/?phone=' + phone +
        '&text=' + encodeURIComponent(message) +
        '&type=phone_number&app_absent=0';
}

document.querySelectorAll('[data-negotiate-title]').forEach(function (button) {
    button.addEventListener('click', function () {
        openWhatsAppNegotiation(
            button.dataset.negotiateTitle,
            Number(button.dataset.negotiatePrice)
        );
    });
});

function localizedArtworkText(title) {
    const language = localStorage.getItem('artlineLanguage') || 'ky';
    if (language !== 'ru') return null;
    const values = {
        'Ала-Тоо таңы': {
            title: 'Утро Ала-Тоо',
            description: 'Работа в технике акрила, передающая утренний свет кыргызской природы.'
        },
        'Ысык-Көл тынычтыгы': {
            title: 'Тишина Иссык-Куля',
            description: 'Акварельная работа, передающая спокойствие и свет Иссык-Куля.'
        },
        'Күндүзгү шаар': {
            title: 'Дневной город',
            description: 'Работа маслом, передающая дневную энергию и архитектурный колорит города.'
        }
    };
    return values[title] || null;
}

function readReviews(title) {
    try {
        const reviews = JSON.parse(localStorage.getItem('artlineReviews')) || {};
        return reviews[title] || [];
    } catch (error) {
        return [];
    }
}

function renderReviews(title) {
    const container = document.getElementById('art-modal-reviews');
    if (!container) return;
    container.replaceChildren();
    readReviews(title).forEach(function (review) {
        const item = document.createElement('article');
        item.className = 'review-item';
        item.innerHTML =
            '<strong>' + escapeHtml(review.name) + '</strong>' +
            '<span>' + '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating) + '</span>' +
            '<p>' + escapeHtml(review.text) + '</p>';
        container.appendChild(item);
    });
}

document.querySelectorAll('[data-view-title]').forEach(function (button) {
    button.addEventListener('click', function () {
        const title = button.dataset.viewTitle;
        const author = button.dataset.viewAuthor;
        const year = button.dataset.viewYear;
        const price = Number(button.dataset.viewPrice);
        const description = button.dataset.viewDescription;
        const preview = button.querySelector('svg') || button.querySelector('img');
        selectedReviewArtwork = title;
        const localized = localizedArtworkText(title);

        document.getElementById('art-modal-title').textContent =
            localized ? localized.title : title;
        document.getElementById('art-modal-author').textContent = author;
        document.getElementById('art-modal-year').textContent = year;
        document.getElementById('art-modal-price').textContent =
            price.toLocaleString('ky-KG') + ' сом';
        document.getElementById('art-modal-description').textContent =
            localized ? localized.description : description;
        document.getElementById('art-modal-preview').replaceChildren(
            preview.cloneNode(true)
        );
        renderReviews(title);

        const buyButton = document.getElementById('art-modal-buy');
        buyButton.onclick = function () {
            closeModal('art-modal');
            prepareOrder(title, price);
        };

        document.getElementById('art-modal-negotiate').onclick = function () {
            closeModal('art-modal');
            openWhatsAppNegotiation(title, price);
        };

        openModal('art-modal');
    });
});

function confirmOrder() {
    const name = document.getElementById('order-name').value.trim();
    const address = document.getElementById('order-address').value.trim();
    const status = document.getElementById('order-status');
    const language = localStorage.getItem('artlineLanguage') || 'ky';

    if (!name || !address) {
        status.textContent = '';
        alert(language === 'ru'
            ? 'Введите имя и адрес доставки.'
            : 'Аты-жөнүңүздү жана жеткирүү дарегиңизди толтуруңуз.');
        return;
    }

    const order = {
        id: 'AR-' + Date.now().toString().slice(-8),
        name: name,
        address: address,
        artwork: selectedArtwork,
        price: selectedPrice,
        status: language === 'ru' ? 'Принят' : 'Кабыл алынды',
        createdAt: new Date().toISOString()
    };
    const orders = readOrders();
    orders.unshift(order);
    saveOrders(orders);

    document.getElementById('order-name').value = '';
    document.getElementById('order-address').value = '';
    status.textContent = language === 'ru'
        ? 'Заказ принят. Номер: ' + order.id
        : 'Буйрутма кабыл алынды. Номери: ' + order.id;
    renderOrders();

    const message =
        'Жаңы буйрутма: ' + order.id + '\n' +
        'Сүрөт: ' + order.artwork + '\n' +
        'Баасы: ' + order.price.toLocaleString('ky-KG') + ' сом\n' +
        'Кардар: ' + order.name + '\n' +
        'Дарек: ' + order.address;
    window.open(
        'https://wa.me/996557506107?text=' + encodeURIComponent(message),
        '_blank'
    );
}

function readOrders() {
    try {
        return JSON.parse(localStorage.getItem('artlineOrders')) || [];
    } catch (error) {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem('artlineOrders', JSON.stringify(orders));
}

function orderStatusIndex(status) {
    const statusMap = {
        'Кабыл алынды': 0, 'Принят': 0,
        'Жыйналууда': 1, 'Собирается': 1,
        'Жолдо': 2, 'В пути': 2,
        'Жеткирилди': 3, 'Доставлен': 3
    };
    return statusMap[status] !== undefined ? statusMap[status] : 0;
}

function renderOrders() {
    const buyerContainer = document.getElementById('buyer-orders');
    const sellerContainer = document.getElementById('seller-orders');
    const orders = readOrders();
    const language = localStorage.getItem('artlineLanguage') || 'ky';
    const steps = language === 'ru'
        ? ['Принят', 'Собирается', 'В пути', 'Доставлен']
        : ['Кабыл алынды', 'Жыйналууда', 'Жолдо', 'Жеткирилди'];

    if (buyerContainer) {
        buyerContainer.replaceChildren();
        orders.forEach(function (order) {
            const activeIndex = orderStatusIndex(order.status);
            const card = document.createElement('article');
            card.className = 'tracking-card';
            card.innerHTML =
                '<h3>' + escapeHtml(order.artwork) + ' — ' + escapeHtml(order.id) + '</h3>' +
                '<p>' + escapeHtml(order.address) + '</p>' +
                '<div class="tracking-steps">' +
                    steps.map(function (step, index) {
                        return '<div class="tracking-step ' + (index <= activeIndex ? 'active' : '') + '">' +
                            (index + 1) + '. ' + step + '</div>';
                    }).join('') +
                '</div>';
            buyerContainer.appendChild(card);
        });
    }

    if (sellerContainer) {
        sellerContainer.replaceChildren();
        if (!orders.length) {
            sellerContainer.innerHTML = language === 'ru'
                ? '<p>Заказов пока нет.</p>'
                : '<p>Буйрутмалар азыр жок.</p>';
            return;
        }
        orders.forEach(function (order, index) {
            const card = document.createElement('article');
            card.className = 'seller-order-card';
            card.innerHTML =
                '<h3>' + escapeHtml(order.id) + ' — ' + escapeHtml(order.artwork) + '</h3>' +
                '<p><strong>' + (language === 'ru' ? 'Клиент:' : 'Кардар:') + '</strong> ' + escapeHtml(order.name) + '</p>' +
                '<p><strong>' + (language === 'ru' ? 'Адрес:' : 'Дарек:') + '</strong> ' + escapeHtml(order.address) + '</p>' +
                '<label>' + (language === 'ru' ? 'Статус доставки' : 'Жеткирүү статусу') + '</label>' +
                '<select data-order-index="' + index + '">' +
                    steps.map(function (step) {
                        return '<option value="' + step + '"' +
                            (order.status === step ? ' selected' : '') + '>' + step + '</option>';
                    }).join('') +
                '</select>';
            sellerContainer.appendChild(card);
        });
        sellerContainer.querySelectorAll('[data-order-index]').forEach(function (select) {
            select.addEventListener('change', function () {
                const ordersToUpdate = readOrders();
                ordersToUpdate[Number(select.dataset.orderIndex)].status = select.value;
                saveOrders(ordersToUpdate);
                renderOrders();
            });
        });
    }
}

function readAccount() {
    try {
        return JSON.parse(localStorage.getItem('artlineAccount'));
    } catch (error) {
        return null;
    }
}

function saveAccount(account) {
    localStorage.setItem('artlineAccount', JSON.stringify(account));
}

function isGmailAddress(value) {
    return /^[a-z0-9._%+-]+@gmail\.com$/i.test(value.trim());
}

function renderAccount() {
    const account = readAccount();
    const accountSection = document.getElementById('account');
    const buyerPanel = document.getElementById('buyer-panel');
    const employeePanel = document.getElementById('employee-panel');
    const loginButton = document.getElementById('login-nav-button');
    const sellerNavButton = document.getElementById('seller-nav-button');
    const sellerDashboard = document.getElementById('seller-dashboard');

    const unauthorizedSeller = account &&
        account.role === 'employee' &&
        !isAuthorizedSeller(account);

    if (unauthorizedSeller) {
        localStorage.removeItem('artlineAccount');
        alert('Сатуучу кабинетине бул Gmail гана кире алат.');
    }

    if (!account || unauthorizedSeller) {
        accountSection.hidden = true;
        sellerDashboard.hidden = true;
        if (sellerNavButton) sellerNavButton.hidden = true;
        if (loginButton) {
            loginButton.hidden = false;
            loginButton.textContent = 'Кабинет';
            loginButton.onclick = function () { openModal('login-modal'); };
        }
        return;
    }

    if (account.auth === 'gmail') {
        account.role = isAuthorizedSellerEmail(account.contact)
            ? 'employee'
            : 'buyer';
        account.mode = account.role;
        saveAccount(account);
    }

    accountSection.hidden = false;
    if (sellerNavButton) {
        sellerNavButton.hidden = !isAuthorizedSeller(account);
    }
    if (loginButton) {
        loginButton.hidden = false;
        loginButton.textContent = 'Кабинет';
        loginButton.onclick = function () {
            document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
        };
    }
    document.getElementById('account-title').textContent =
        'Кош келиңиз, ' + account.name;

    const isBuyer = account.mode === 'buyer';
    buyerPanel.hidden = !isBuyer;
    employeePanel.hidden = isBuyer;
}

async function registerAccount() {
    const name = document.getElementById('reg-name').value.trim();
    const contact = document.getElementById('reg-contact').value.trim();
    const role = document.getElementById('reg-role').value;

    if (!name || !contact) {
        alert('Бардык талааларды толтуруңуз.');
        return;
    }

    if (!isGmailAddress(contact)) {
        alert('Gmail дарегин туура киргизиңиз (мисалы: name@gmail.com).');
        return;
    }

    if (role === 'employee' && !isAuthorizedSellerEmail(contact)) {
        alert('Сатуучу кабинетине yryskeldisaripov2@gmail.com гана каттала алат.');
        return;
    }

    const account = {
        name: name,
        contact: contact.trim().toLowerCase(),
        role: role,
        mode: role
    };

    saveAccount(account);
    closeModal('registration-modal');
    renderAccount();
    if (role === 'employee') {
        openSellerDashboard();
    } else {
        document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
    }
}

function loginAccount() {
    const contact = document.getElementById('login-contact').value.trim();

    if (!isGmailAddress(contact)) {
        alert('Gmail дарегин туура киргизиңиз.');
        return;
    }

    const gmail = contact.trim().toLowerCase();
    let account = readAccount();
    const existingAccount = account &&
        String(account.contact).trim().toLowerCase() === gmail;

    if (!existingAccount) {
        account = {
            name: gmail.split('@')[0].replace(/[._]+/g, ' '),
            contact: gmail,
            role: isAuthorizedSellerEmail(gmail) ? 'employee' : 'buyer',
            mode: isAuthorizedSellerEmail(gmail) ? 'employee' : 'buyer'
        };
    } else if (account.role === 'employee' && !isAuthorizedSellerEmail(gmail)) {
        account.role = 'buyer';
        account.mode = 'buyer';
    }

    saveAccount(account);

    closeModal('login-modal');
    renderAccount();
    if (isAuthorizedSeller(account)) {
        openSellerDashboard();
    } else {
        document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
    }
}

const sellArtImage = document.getElementById('sell-art-image');
const sellArtPreview = document.getElementById('sell-art-preview');

sellArtImage.addEventListener('change', function () {
    const file = sellArtImage.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function () {
        sellArtPreview.src = reader.result;
        sellArtPreview.hidden = false;
    };
    reader.readAsDataURL(file);
});

function readSellerArts() {
    try {
        return JSON.parse(localStorage.getItem('sellerArts')) || [];
    } catch (error) {
        return [];
    }
}

function saveSellerArts(arts) {
    localStorage.setItem('sellerArts', JSON.stringify(arts));
}

function escapeHtml(value) {
    const element = document.createElement('div');
    element.textContent = value;
    return element.innerHTML;
}

function readRemovedGalleryArts() {
    try {
        return JSON.parse(localStorage.getItem('artlineRemovedGalleryArts')) || [];
    } catch (error) {
        return [];
    }
}

function saveRemovedGalleryArts(ids) {
    localStorage.setItem('artlineRemovedGalleryArts', JSON.stringify(ids));
}

function removeGalleryArt(id) {
    if (!window.confirm('Бул сүрөттү галереядан өчүрөсүзбү?')) return;
    const ids = readRemovedGalleryArts();
    if (!ids.includes(id)) ids.push(id);
    saveRemovedGalleryArts(ids);
    renderSellerArts();
}

function restoreRemovedGalleryArts() {
    if (!window.confirm('Өчүрүлгөн бардык сүрөттөрдү калыбына келтиресизби?')) return;
    saveRemovedGalleryArts([]);
    renderSellerArts();
}

function renderSellerArts() {
    const gallery = document.getElementById('art-gallery');
    const sellerList = document.getElementById('seller-art-list');
    const language = localStorage.getItem('artlineLanguage') || 'ky';
    const removedIds = readRemovedGalleryArts();

    document.querySelectorAll('[data-seller-art]').forEach(function (card) {
        card.remove();
    });
    if (sellerList) sellerList.replaceChildren();
    document.querySelectorAll('[data-gallery-art-id]').forEach(function (card) {
        card.hidden = removedIds.includes(card.dataset.galleryArtId);
    });

    if (sellerList) {
        document.querySelectorAll('[data-gallery-art-id]').forEach(function (card) {
            if (removedIds.includes(card.dataset.galleryArtId)) return;
            const title = card.querySelector('h3')?.textContent || 'Сүрөт';
            const image = card.querySelector('img');
            const item = document.createElement('article');
            item.className = 'seller-art-item';
            item.innerHTML =
                (image
                    ? '<img src="' + escapeHtml(image.getAttribute('src') || '') + '" alt="' + escapeHtml(title) + '">'
                    : '<div class="seller-default-preview"></div>') +
                '<div class="seller-art-item-info">' +
                    '<div><h3>' + escapeHtml(title) + '</h3>' +
                    '<p>Владелец галереясы</p></div>' +
                    '<button type="button" class="delete-art-button" data-remove-gallery-id="' +
                    escapeHtml(card.dataset.galleryArtId) + '">Өчүрүү</button>' +
                '</div>';
            sellerList.appendChild(item);
        });

        sellerList.querySelectorAll('[data-remove-gallery-id]').forEach(function (button) {
            button.addEventListener('click', function () {
                removeGalleryArt(button.dataset.removeGalleryId);
            });
        });
    }

    readSellerArts().forEach(function (art, index) {
        const card = document.createElement('article');
        card.className = 'art-card';
        card.dataset.sellerArt = 'true';
        card.innerHTML =
            '<div class="art-image">' +
                '<img src="' + art.image + '" alt="' + escapeHtml(art.title) + '" style="width:100%;height:100%;object-fit:cover">' +
                '<span class="status">Жаңы</span>' +
            '</div>' +
            '<div class="art-info">' +
                '<div><h3>' + escapeHtml(art.title) + '</h3>' +
                '<p>Автор: ' + escapeHtml(art.author) + '</p></div>' +
                '<strong>' + Number(art.price).toLocaleString('ky-KG') + ' сом</strong>' +
                '<button type="button" data-seller-title="' + escapeHtml(art.title) + '" data-seller-price="' + Number(art.price) + '">Сатып алуу</button>' +
                '<button type="button" class="negotiate-button" data-seller-negotiate-title="' + escapeHtml(art.title) + '" data-seller-negotiate-price="' + Number(art.price) + '">Соодалашуу</button>' +
            '</div>';
        gallery.appendChild(card);

        card.querySelector('[data-seller-title]').addEventListener('click', function () {
            prepareOrder(art.title, Number(art.price));
        });

        card.querySelector('[data-seller-negotiate-title]').addEventListener('click', function () {
            openWhatsAppNegotiation(art.title, Number(art.price));
        });

        if (sellerList) {
            const item = document.createElement('article');
            item.className = 'seller-art-item';
            item.innerHTML =
                '<img src="' + art.image + '" alt="' + escapeHtml(art.title) + '">' +
                '<div class="seller-art-item-info">' +
                    '<div><h3>' + escapeHtml(art.title) + '</h3>' +
                    '<p>' + Number(art.price).toLocaleString('ky-KG') + ' сом</p></div>' +
                    '<button type="button" class="delete-art-button" data-delete-index="' + index + '">Өчүрүү</button>' +
                '</div>';
            sellerList.appendChild(item);

            item.querySelector('.delete-art-button').addEventListener('click', function () {
                if (!confirm('Бул эмгекти өчүрөсүзбү?')) return;

                const arts = readSellerArts();
                arts.splice(index, 1);
                saveSellerArts(arts);
                renderSellerArts();
            });
        }
    });
}

document.getElementById('sell-art-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const title = document.getElementById('sell-art-title').value.trim();
    const author = document.getElementById('sell-art-author').value.trim();
    const price = Number(document.getElementById('sell-art-price').value);
    const status = document.getElementById('sell-art-status');
    const image = sellArtPreview.hidden ? '' : sellArtPreview.src;

    if (!title || !author || price <= 0 || !image) {
        status.style.color = '#b44c31';
        status.textContent = 'Аталышын, автордун атын, баасын жана сүрөттү толтуруңуз.';
        return;
    }

    const arts = readSellerArts();
    arts.unshift({ title, author, price, image });

    try {
        saveSellerArts(arts);
    } catch (error) {
        status.style.color = '#b44c31';
        status.textContent = 'Сүрөт өтө чоң. Кичирээк сүрөттү тандаңыз.';
        return;
    }

    renderSellerArts();
    event.currentTarget.reset();
    sellArtPreview.hidden = true;
    sellArtPreview.removeAttribute('src');
    status.style.color = '#39775f';
    status.textContent = 'Сүрөтүңүз галереяга кошулду.';
});

renderAccount();
renderSellerArts();
loadDeliveryInfo();
renderOrders();
renderShop();
renderCart();

const languageSelect = document.getElementById('language-select');
if (languageSelect) {
    const savedLanguage = localStorage.getItem('artlineLanguage') || 'ky';
    languageSelect.value = savedLanguage;
    applyLanguage(savedLanguage);
    languageSelect.addEventListener('change', function () {
        applyLanguage(languageSelect.value);
        renderShop();
        renderCart();
    });
}

const reviewSubmit = document.getElementById('review-submit');
if (reviewSubmit) {
    reviewSubmit.addEventListener('click', function () {
        if (!selectedReviewArtwork) return;
        const name = document.getElementById('review-name').value.trim();
        const rating = Number(document.getElementById('review-rating').value);
        const text = document.getElementById('review-text').value.trim();
        if (!name || !text) {
            alert(document.documentElement.lang === 'ru'
                ? 'Введите имя и комментарий.'
                : document.documentElement.lang === 'en'
                    ? 'Enter your name and comment.'
                    : 'Аты-жөнүңүздү жана сын-пикириңизди жазыңыз.');
            return;
        }
        let reviews = {};
        try {
            reviews = JSON.parse(localStorage.getItem('artlineReviews')) || {};
        } catch (error) {
            reviews = {};
        }
        reviews[selectedReviewArtwork] = reviews[selectedReviewArtwork] || [];
        reviews[selectedReviewArtwork].unshift({ name, rating, text });
        localStorage.setItem('artlineReviews', JSON.stringify(reviews));
        document.getElementById('review-name').value = '';
        document.getElementById('review-text').value = '';
        renderReviews(selectedReviewArtwork);
    });
}
