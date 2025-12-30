document.addEventListener('DOMContentLoaded', () => {

    //  البحث 
    
    // عناصر الصفحة الرئيسية
    const homeSearchInput = document.querySelector('.search-box input');
    const homeSearchBtn = document.querySelector('.search-box button');

    // عناصر صفحة المباريات
    const matchesSearchInput = document.getElementById('matchSearch');

    // دالة الانتقال من الصفحة الرئيسية
    function handleHomeSearch() {
        if (homeSearchInput) {
            const query = homeSearchInput.value.trim();
            if (query !== "") {
                window.location.href = `matches.html?search=${encodeURIComponent(query)}`;
            } else {
                window.location.href = "matches.html";
            }
        }
    }

    // تفعيل البحث في الرئيسية (عند النقر أو ضغط Enter)
    if (homeSearchBtn && homeSearchInput) {
        homeSearchBtn.addEventListener('click', handleHomeSearch);
        homeSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleHomeSearch();
        });
    }

    // دالة تصفية الكروت في صفحة المباريات
    function filterMatches(term) {
        const cards = document.querySelectorAll('.match-card');
        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const stadium = card.querySelector('.stadium').innerText.toLowerCase();
            const isVisible = title.includes(term.toLowerCase()) || stadium.includes(term.toLowerCase());
            card.style.display = isVisible ? "block" : "none";
        });
    }

    // تنفيذ التصفية عند تحميل صفحة المباريات (إذا كان هناك بحث قادم من الرئيسية)
    if (matchesSearchInput) {
        const urlParams = new URLSearchParams(window.location.search);
        const queryFromUrl = urlParams.get('search');

        if (queryFromUrl) {
            matchesSearchInput.value = queryFromUrl;
            filterMatches(queryFromUrl);
        }

        // تفعيل التصفية أثناء الكتابة اليدوية في صفحة المباريات
        matchesSearchInput.addEventListener('input', (e) => {
            filterMatches(e.target.value);
        });
    }

    // --- نقل بيانات المباراة المختارة إلى صفحة الحجز ---

    const matchCards = document.querySelectorAll('.match-card');
    matchCards.forEach(card => {
        card.addEventListener('click', function() {
            const bookingData = {
                title: this.querySelector('h3').innerText,
                stadium: this.querySelector('.stadium').innerText,
                day: this.querySelector('.day').innerText,
                month: this.querySelector('.month').innerText
            };
            localStorage.setItem('selectedMatch', JSON.stringify(bookingData));
        });
    });

    // - عرض البيانات في صفحة الحجز وحساب السعر ---

    const finalPriceDisplay = document.getElementById('finalPrice');
    if (finalPriceDisplay) {
        const savedData = localStorage.getItem('selectedMatch');
        if (savedData) {
            const match = JSON.parse(savedData);
            document.querySelector('.summary-details h2').innerText = match.title;
            document.querySelector('.venue').innerText =`🏟 ${match.stadium}` ;
            document.querySelector('.date').innerText = `📅 ${match.day} ${match.month} 2025`;
        }

        const ticketSelect = document.getElementById('ticketType');
        const ticketCount = document.getElementById('ticketCount');
        const stands = document.querySelectorAll('.stand');

        function updatePrice() {
            const price = ticketSelect.options[ticketSelect.selectedIndex].getAttribute('data-price') || 0;
            const count = ticketCount.value || 1;
            finalPriceDisplay.innerText = (price * count) + " دولار";
            




            // تمييز منطقة الملعب
            const type = ticketSelect.value;
            stands.forEach(s => {
                s.classList.toggle('active', s.getAttribute('data-type') === type);
            });
        }

        ticketSelect.addEventListener('change', updatePrice);
        ticketCount.addEventListener('input', updatePrice);
    }
    
});





/*اشعار عند حجز التذكرة  */
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const emailInput = document.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value : "بريدك الإلكتروني";

        alert(
            " تم تأكيد الحجز بنجاح!\n\n" +
            " تم إرسال التذكرة إلى بريدك الإلكتروني:\n" +
            email
        );

        bookingForm.reset();
    });
}
