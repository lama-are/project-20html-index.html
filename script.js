document.addEventListener("DOMContentLoaded", () => {

  /* ====== كود الفلترة ====== */
  const buttons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.getAttribute("data-category");

      menuItems.forEach((item) => {
        if (category === "all" || item.getAttribute("data-category") === category) {
          item.style.display = "flex";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  /* ====== كود تدوير Daytime ====== */
  const daytimeItems = document.querySelectorAll("#daytime .daytime-item");
  let order = [0, 1, 2, 3];

  setInterval(() => {
    order.unshift(order.pop()); // تدوير
    daytimeItems.forEach((item, index) => {
      item.style.order = order[index];
    });
  }, 2000);

  /* ====== كود نموذج الاتصال مع رسالة النجاح ====== */
  const form = document.getElementById('contactForm');

  if(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault(); // منع إعادة تحميل الصفحة
      alert('تم حفظ البيانات بنجاح!\nYour data has been saved successfully!');
      form.reset(); // إعادة تعيين الحقول بعد الإرسال
    });
  }

});