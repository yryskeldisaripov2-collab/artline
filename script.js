const AUTHORIZED_SELLER_EMAIL = 'yryskeldisaripov2@gmail.com';
const AUTHORIZED_SELLER_PASSWORD_HASH =
    'd5ddce26a3ea8539befc5c1284cb87f662c6e6b299be3f40fd7a05b1107030c2';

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

let selectedArtwork = '';
let selectedPrice = 0;

const cardNumberInput = document.getElementById('card-number');
const cardExpiryInput = document.getElementById('card-expiry');

cardNumberInput.addEventListener('input', function () {
    const digits = cardNumberInput.value.replace(/\D/g, '').slice(0, 16);
    cardNumberInput.value = digits.replace(/(.{4})/g, '$1 ').trim();
});

cardExpiryInput.addEventListener('input', function () {
    const digits = cardExpiryInput.value.replace(/\D/g, '').slice(0, 4);
    cardExpiryInput.value = digits.length > 2
        ? digits.slice(0, 2) + '/' + digits.slice(2)
        : digits;
});

function openGeneralOrder() {
    prepareOrder('Сүрөт же жеке заказ', 0);
    document.getElementById('order-description').textContent =
        'Өлчөмү, стили жана баасы менен байланышабыз';
}

function openCart() {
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
    openModal('order-modal');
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

document.querySelectorAll('[data-view-title]').forEach(function (button) {
    button.addEventListener('click', function () {
        const title = button.dataset.viewTitle;
        const author = button.dataset.viewAuthor;
        const year = button.dataset.viewYear;
        const price = Number(button.dataset.viewPrice);
        const description = button.dataset.viewDescription;
        const preview = button.querySelector('svg');

        document.getElementById('art-modal-title').textContent = title;
        document.getElementById('art-modal-author').textContent = author;
        document.getElementById('art-modal-year').textContent = year;
        document.getElementById('art-modal-price').textContent =
            price.toLocaleString('ky-KG') + ' сом';
        document.getElementById('art-modal-description').textContent = description;
        document.getElementById('art-modal-preview').replaceChildren(
            preview.cloneNode(true)
        );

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
    const cardName = document.getElementById('card-name').value.trim();
    const cardNumber = document.getElementById('card-number').value.replace(/\D/g, '');
    const cardExpiry = document.getElementById('card-expiry').value.trim();
    const cardCvc = document.getElementById('card-cvc').value.trim();
    const expiryParts = cardExpiry.split('/');
    const status = document.getElementById('order-status');

    if (!name || !address) {
        status.textContent = '';
        alert('Аты-жөнүңүздү жана жеткирүү дарегиңизди толтуруңуз.');
        return;
    }

    if (!cardName || cardNumber.length < 16 || !/^\d{2}\/\d{2}$/.test(cardExpiry) ||
        !/^\d{3,4}$/.test(cardCvc)) {
        status.textContent = '';
        alert('Банк карточкасынын маалыматтарын толук жана туура толтуруңуз.');
        return;
    }

    const expiryMonth = Number(expiryParts[0]);
    if (expiryMonth < 1 || expiryMonth > 12) {
        status.textContent = '';
        alert('Карточканын мөөнөтүн туура киргизиңиз.');
        return;
    }

    document.getElementById('order-name').value = '';
    document.getElementById('order-address').value = '';
    document.getElementById('card-name').value = '';
    document.getElementById('card-number').value = '';
    document.getElementById('card-expiry').value = '';
    document.getElementById('card-cvc').value = '';
    status.textContent = 'Буйрутма кабыл алынды. Төлөм маалыматы текшерүүдө.';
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

async function hashPassword(password) {
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
        .map(function (byte) {
            return byte.toString(16).padStart(2, '0');
        })
        .join('');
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
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;

    if (!name || !contact || !password) {
        alert('Бардык талааларды толтуруңуз.');
        return;
    }

    if (!isGmailAddress(contact)) {
        alert('Gmail дарегин туура киргизиңиз (мисалы: name@gmail.com).');
        return;
    }

    if (password.length < 6) {
        alert('Пароль кеминде 6 символдон турушу керек.');
        return;
    }

    if (role === 'employee' && !isAuthorizedSellerEmail(contact)) {
        alert('Сатуучу кабинетине yryskeldisaripov2@gmail.com гана каттала алат.');
        return;
    }

    const account = {
        name: name,
        contact: contact.trim().toLowerCase(),
        passwordHash: await hashPassword(password),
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

function openForgotPassword() {
    const loginContact = document.getElementById('login-contact').value.trim();
    closeModal('login-modal');
    document.getElementById('reset-contact').value = loginContact;
    openModal('forgot-password-modal');
}

async function resetPassword() {
    const contact = document.getElementById('reset-contact').value.trim();
    const password = document.getElementById('reset-password').value;
    const confirmation = document.getElementById('reset-password-confirm').value;
    let account = readAccount();

    if (!isGmailAddress(contact)) {
        alert('Gmail дарегин туура киргизиңиз.');
        return;
    }

    if (!account || contact.toLowerCase() !== String(account.contact).trim().toLowerCase()) {
        if (isAuthorizedSellerEmail(contact)) {
            account = {
                name: 'Владелец',
                contact: AUTHORIZED_SELLER_EMAIL,
                role: 'employee',
                mode: 'employee'
            };
        } else {
            alert('Бул Gmail дареги менен аккаунт табылган жок.');
            return;
        }
    }

    if (password.length < 6) {
        alert('Жаңы пароль кеминде 6 символдон турушу керек.');
        return;
    }

    if (password !== confirmation) {
        alert('Парольдор дал келбейт.');
        return;
    }

    account.password = undefined;
    account.passwordHash = await hashPassword(password);
    saveAccount(account);

    document.getElementById('reset-password').value = '';
    document.getElementById('reset-password-confirm').value = '';
    closeModal('forgot-password-modal');
    alert('Пароль ийгиликтүү жаңырды.');
    openModal('login-modal');
}

async function loginAccount() {
    const contact = document.getElementById('login-contact').value.trim();
    const password = document.getElementById('login-password').value;
    let account = readAccount();

    if (isAuthorizedSellerEmail(contact)) {
        const passwordHash = await hashPassword(password);
        const ownerAccountMatches =
            passwordHash === AUTHORIZED_SELLER_PASSWORD_HASH ||
            (account &&
                isAuthorizedSellerEmail(account.contact) &&
                account.passwordHash === passwordHash);

        if (!ownerAccountMatches) {
            alert('Владелец Gmail же пароль туура эмес.');
            return;
        }

        account = {
            name: 'Владелец',
            contact: AUTHORIZED_SELLER_EMAIL,
            passwordHash: passwordHash,
            role: 'employee',
            mode: 'employee'
        };
        saveAccount(account);
        closeModal('login-modal');
        renderAccount();
        openSellerDashboard();
        return;
    }

    if (!account) {
        alert('Алгач регистрациядан өтүңүз.');
        closeModal('login-modal');
        openModal('registration-modal');
        return;
    }

    if (!isGmailAddress(contact)) {
        alert('Gmail дарегин туура киргизиңиз.');
        return;
    }

    const passwordHash = await hashPassword(password);
    const matchesLegacyPassword = account.password === password;

    if (contact.trim().toLowerCase() !== String(account.contact).trim().toLowerCase() ||
        (!account.passwordHash && !matchesLegacyPassword) ||
        (account.passwordHash && passwordHash !== account.passwordHash)) {
        alert('Email/телефон же пароль туура эмес.');
        return;
    }

    if (account.password && !account.passwordHash) {
        account.password = undefined;
        account.passwordHash = passwordHash;
        saveAccount(account);
    }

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

function renderSellerArts() {
    const gallery = document.getElementById('art-gallery');
    const sellerList = document.getElementById('seller-art-list');
    document.querySelectorAll('[data-seller-art]').forEach(function (card) {
        card.remove();
    });
    if (sellerList) sellerList.replaceChildren();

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
