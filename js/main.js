const validation = document.querySelector('.validation');
const fullName = document.querySelector('.fullname');
const degree = document.querySelector('.degree');
const field = document.querySelector('.field');
const studentImg = document.querySelector('.student-img');
const studentId = document.querySelector('.stid');
const errorMessage = document.querySelector('.error-message');
const container = document.querySelector('.container');

// لیست اطلاعات افراد بر اساس ID
const studentsDatabase = {
    "713DCFDB-8D43-4915-B19E-01B2FB02FE73": {
        firstName: "مانا",
        lastName: "محمدی",
        educationDegreeName: "كارشناسي ارشد ناپيوسته",
        educationFieldName: "مهندسي برق گرايش مدارهاي مجتمع الكترونيك",
        studentNumber: "810105280",
        image: "images/user1.jpg", // عکس نفر اول در پوشه images
        isActive: true
    },
    "713DCFDB-8D43-4915-B19E-02B2FB02FE43": {
        firstName: "روژینا",
        lastName: "نام خانوادگی",
        educationDegreeName: "كارشناسي ارشد ناپيوسته",
        educationFieldName: "مهندسي برق گرايش مدارهاي مجتمع الكترونيك",
        studentNumber: "810100000",
        image: "images/user2.jpg", // عکس نفر دوم در پوشه images
        isActive: true
    }
};

// خواندن مقدار id از آدرس مرورگر
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if (id && studentsDatabase[id]) {
    const data = studentsDatabase[id];

    fullName.textContent = data.firstName + " " + data.lastName;
    degree.textContent = `دانشجوی ${data.educationDegreeName}`;
    field.textContent = `رشته ${data.educationFieldName}`;
    studentImg.src = data.image;
    studentId.textContent = data.studentNumber;

    if (data.isActive) {
        validation.innerHTML = '"این کارت معتبر است"';
        validation.style.color = 'rgb(18, 165, 18)';
    } else {
        validation.innerHTML = '"این کارت نامعتبر است"';
        validation.style.color = 'red';
    }

    container.style.opacity = 1;
    errorMessage.style.opacity = 0;
} else {
    // نمایش پیام خطا در صورتی که id در لیست نباشد یا وارد نشده باشد
    container.style.opacity = 0;
    errorMessage.style.opacity = 1;
}