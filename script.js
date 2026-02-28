const menuData = [
    {
        id: 1,
        title: 'كرواسون زبدة',
        desc: 'كرواسون فرنسي هش وطازج مخبوز بالزبدة الطبيعية.',
        price: '35 ج',
        category: 'pastries',
        imageUrl: 'https://images.unsplash.com/photo-1555507015-1cfac11b3321?auto=format&fit=crop&w=600&q=80',
        delay: '0.1s'
    },
    {
        id: 2,
        title: 'باتيه بالجبنة',
        desc: 'باتيه مورق محشو بجبنة الفيتا اللذيذة والنعناع.',
        price: '30 ج',
        category: 'pastries',
        imageUrl: 'https://images.unsplash.com/photo-1623366302587-bcaea95529fc?auto=format&fit=crop&w=600&q=80',
        delay: '0.2s'
    },
    {
        id: 3,
        title: 'كرواسون لوز',
        desc: 'كرواسون محشو بكريمة اللوز الغنية ومغطى بشرائح اللوز المحمص.',
        price: '55 ج',
        category: 'pastries',
        imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80',
        delay: '0.3s'
    },
    {
        id: 4,
        title: 'دانيش فواكه',
        desc: 'عجينة الدانيش الهشة مع الكاسترد ومغطاة بالفواكه الطازجة.',
        price: '45 ج',
        category: 'pastries',
        imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
        delay: '0.4s'
    },
    {
        id: 5,
        title: 'دوناتس شوكولاتة',
        desc: 'دوناتس هشة مغطاة بطبقة غنية من الشوكولاتة البلجيكية.',
        price: '45 ج',
        category: 'sweets',
        imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
        delay: '0.5s'
    },
    {
        id: 6,
        title: 'كب كيك فراولة',
        desc: 'كب كيك فانيليا مع كريمة الفراولة الطازجة.',
        price: '40 ج',
        category: 'sweets',
        imageUrl: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80',
        delay: '0.6s'
    },
    {
        id: 7,
        title: 'سينابون رول',
        desc: 'رولز القرفة الهشة مع صوص الجبنة الكريمي وصوص الكراميل الساخن.',
        price: '65 ج',
        category: 'sweets',
        imageUrl: 'https://images.unsplash.com/photo-1509365465974-eb193f0b0934?auto=format&fit=crop&w=600&q=80',
        delay: '0.7s'
    },
    {
        id: 8,
        title: 'كيكة الشوكولاتة',
        desc: 'شريحة كيك شوكولاتة غنية بالفادج وطبقات كريمة الشوكولاتة.',
        price: '85 ج',
        category: 'sweets',
        imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
        delay: '0.8s'
    },
    {
        id: 9,
        title: 'خبز باجيت فرنسي',
        desc: 'خبز فرنسي تقليدي مقرمش من الخارج وطري من الداخل.',
        price: '25 ج',
        category: 'breads',
        imageUrl: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80',
        delay: '0.1s'
    },
    {
        id: 10,
        title: 'توست أسمر',
        desc: 'خبز توست صحي مخبوز بدقيق القمح الكامل.',
        price: '40 ج',
        category: 'breads',
        imageUrl: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=600&q=80',
        delay: '0.2s'
    },
    {
        id: 11,
        title: 'خبز الساوردو',
        desc: 'خبز العجينة الحامضة (الساوردو) الكلاسيكي.',
        price: '70 ج',
        category: 'breads',
        imageUrl: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=600&q=80',
        delay: '0.3s'
    },
    {
        id: 12,
        title: 'خبز الفوكاشيا',
        desc: 'خبز إيطالي أصيل بزيت الزيتون والروزماري.',
        price: '65 ج',
        category: 'breads',
        imageUrl: 'https://images.unsplash.com/photo-1593348123282-3531bfa2129c?auto=format&fit=crop&w=600&q=80',
        delay: '0.4s'
    }
];

const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderMenu(items) {
    menuGrid.innerHTML = '';

    if (items.length === 0) {
        menuGrid.innerHTML = '<p style="text-align:center; width:100%; font-size:1.2rem; color:#666;">لا توجد عناصر في هذا القسم حالياً.</p>';
        return;
    }

    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.style.animationDelay = item.delay;

        menuItem.innerHTML = `
            <div class="item-visual">
                <img src="${item.imageUrl}" alt="${item.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80'">
            </div>
            <div class="item-content">
                <h3 class="item-title">${item.title}</h3>
                <p class="item-desc">${item.desc}</p>
                <div class="item-footer">
                    <span class="item-price">${item.price}</span>
                    <button class="add-btn" aria-label="أضف للسلة">+</button>
                </div>
            </div>
        `;

        menuGrid.appendChild(menuItem);
    });
}

// Initial render
renderMenu(menuData);

// Filtering logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        if (filterValue === 'all') {
            renderMenu(menuData);
        } else {
            const filteredData = menuData.filter(item => item.category === filterValue);
            renderMenu(filteredData);
        }
    });
});

// Smooth scroll for hero button
document.getElementById('view-menu-btn').addEventListener('click', () => {
    document.getElementById('menu-section').scrollIntoView({
        behavior: 'smooth'
    });
});
