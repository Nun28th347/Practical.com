let spacePressCount = 0; // ตัวแปรสำหรับนับจำนวนครั้งที่กด Spacebar

window.addEventListener('keydown', function(e) {
    if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault(); // กันไม่ให้หน้าจอเลื่อนลง
        
        spacePressCount++; // เพิ่มจำนวนการนับทุกครั้งที่กด
        
        const logoWrapper = document.querySelector('.bg-text-wrapper');
        const editorialMenu = document.querySelector('.editorial-dropdown');
        
        if (spacePressCount === 1) {
            // กดครั้งที่ 1: ย่อขนาดโลโก้ PLAIMANAS (และให้เป็นคลาสนี้ตลอดไป)
            logoWrapper.classList.add('shrink');
            
        } else if (spacePressCount % 2 === 0) {
            // กดครั้งที่ 2 (และครั้งคู่ทั้งหมด): เปิดเมนู EDITORIAL จอดำ
            editorialMenu.classList.add('force-open');
            
        } else {
            // กดครั้งที่ 3 (และครั้งคี่ทั้งหมดถัดจากนี้): ปิดเมนู EDITORIAL
            editorialMenu.classList.remove('force-open');
        }
    }
});


// =========================================
// แอนิเมชัน 3 ระดับของคำว่า BESTSELLER (กลาง -> กลางของล่าง -> ล่าง)
// =========================================
window.addEventListener('scroll', function() {
    const wrapper = document.querySelector('.bestseller-section .image-wrapper');
    const text = document.querySelector('.bestseller-section .overlay-text');

    if (wrapper && text) {
        // เช็กตำแหน่งวิดีโอเทียบกับหน้าจอ
        const rect = wrapper.getBoundingClientRect();

        // ไถจอลงมาจนวิดีโอเริ่มมุดขอบบนของจอ
        if (rect.top > 0) {
            // 📍 สเต็ป 1: "กลาง" (ยังไม่มุดขอบจอ)
            text.classList.remove('level-2', 'level-3');
            
        } else if (rect.top <= 0 && rect.top > -250) {
            // 📍 สเต็ป 2: "กลางของล่าง" (มุดขอบจอไปนิดนึง: 0 ถึง -250px)
            text.classList.add('level-2');
            text.classList.remove('level-3');
            
        } else {
            // 📍 สเต็ป 3: "ล่าง" (มุดขอบจอลึกกว่า -250px)
            text.classList.add('level-3');
            text.classList.remove('level-2');
        }
    }
});


const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeBtn = document.getElementById('closeBtn');
const mobileMenu = document.getElementById('mobileMenu');
const editorialBtn = document.getElementById('editorialMobileBtn');
const editorialGroup = document.querySelector('.mobile-editorial-group');

// เปิดเมนู
hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden'; // กันเลื่อนหน้าจอข้างหลัง
});

// ปิดเมนู
closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// คลิก EDITORIAL เพื่อเปิด Submenu
editorialBtn.addEventListener('click', () => {
    editorialGroup.classList.toggle('active');
});

// ดักคลิกที่ปุ่มภาษา (Mobile Only)
document.querySelector('.lang-btn').addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation(); // 💥 กันไม่ให้ Event มันไหลไปโดนตัวอื่น 💥
        
        // สลับคลาสที่ตัวแม่ (lang-dropdown)
        this.parentElement.classList.toggle('active-menu');
    }
});