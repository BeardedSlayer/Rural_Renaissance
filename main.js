const catalog = document.querySelectorAll('.catalog__grid');
const currencyBtn = document.querySelector('.header__currency');


document.addEventListener('DOMContentLoaded', function () {
    new Splide('#image-carousel', {
        perPage: 1,
        breakpoints: {
            640: {
                perPage: 1,
            },
        },
    }).mount();
});

let products = [];

let currentCurrency = 'RUB';
const currencySymbols = {
    RUB: '₽',
    USD: '$'
};

currencyBtn.addEventListener('click', (e) => {
    const btn = e.target.closest('.header__currency-btn');

    if (!btn) {
        return;
    }
    if (btn.classList.contains('header__currency-btn--active')) {
        return;
    }

    const activeBtn = currencyBtn.querySelector('.header__currency-btn--active')

    activeBtn.classList.remove('header__currency-btn--active');
    btn.classList.add('header__currency-btn--active');

    currentCurrency = btn.dataset.currency
    renderProducts()
})

async function loadProducts() {
    try {

        const response = await fetch('events.json');
        if (!response.ok) {
            throw new Error(`Ошибка сети: ${response.status}`);
        }

        const data = await response.json();
        products = data;
        renderProducts();
        console.log(products);


    } catch (error) {
        console.error('Не удалось загрузить товары:', error);
    }
}

function buildProducts(productList) {
    let html = '';
    productList.forEach(item => {
        const dayWord = item.duration === 1 ? 'день' : 'дня'

        html +=
            `
                <article class="event__card">
                    <div class="event__card-head">
                            <img class="event__card-photo" src="${item.imgSrc}" alt="Фото Мероприятия">
                            <span class="event__card-duration">${item.duration} ${dayWord}</span>
                    </div>
                    <p class="event__card-title">${item.title}</p>
                    <span class="event__card-locate">${item.location}</span>
                    <div class="event__card-footer">
                        <p class="event__card-count">${item.price[currentCurrency]} ${currencySymbols[currentCurrency]}</p>
                        <button class="button event__card-button">Забронировать</button>
                    </div>
                </article>
        `
    })
    return html;
}

function renderProducts(productsRender = products) {

    const firstPart = productsRender.slice(0, 6);
    const secondPart = productsRender.slice(6, 12);


    if (productsRender.length === 0) {
        catalog[0].innerHTML = '<p class = "catalog__empty">Ошибка загрузки каталога. Попробуйте позже</p>';
        return;
    }
    catalog[0].innerHTML = buildProducts(firstPart);
    catalog[1].innerHTML = buildProducts(secondPart);
}

loadProducts();