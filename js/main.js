// ۱. تعریف اطلاعات کاربران بر اساس ID آن‌ها
const usersData = {
    "713DCFDB-8D43-4915-B19E-02B2FB02FE43": {
        validation: "معتبر است",
        fullname: "نام و نام خانوادگی کاربر اول",
        degree: "کارشناسی ارشد",
        field: "مهندسی کامپیوتر",
        stid: "810100001",
        photo: "images/user1.jpg"
    },
    "USER-2-ID-HERE": {
        validation: "معتبر است",
        fullname: "نام و نام خانوادگی کاربر دوم",
        degree: "دکتری",
        field: "مهندسی برق",
        stid: "810100002",
        photo: "images/user2.jpg"
    }
};

// ۲. خواندن id از آدرس صفحه (URL)
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id');

// ۳. پیدا کردن المان‌های تمپلیت در HTML
const errorMsg = document.querySelector('.error-message');
const container = document.querySelector('.container');

// ۴. بررسی وجود کاربر و پر کردن تمپلیت
if (userId && usersData[userId]) {
    const user = usersData[userId];

    // مخفی کردن پیام خطا و نمایش کارت
    if (errorMsg) errorMsg.style.display = 'none';
    if (container) container.style.display = 'block';

    // جایگذاری اطلاعات کاربر در کلاس‌های تمپلیت
    document.querySelector('.validation').textContent = user.validation;
    document.querySelector('.fullname').textContent = user.fullname;
    document.querySelector('.degree').textContent = user.degree;
    document.querySelector('.field').textContent = user.field;
    document.querySelector('.stid').textContent = user.stid;
    document.querySelector('.student-img').src = user.photo;
} else {
    // اگر ID اشتباه بود یا وجود نداشت، پیام خطای خود تمپلیت نمایش داده شود
    if (container) container.style.display = 'none';
    if (errorMsg) errorMsg.style.display = 'block';
}