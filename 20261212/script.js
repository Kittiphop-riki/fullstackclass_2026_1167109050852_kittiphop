// ตรวจสอบฟอร์มติดต่อ
const form = document.getElementById("contactForm");

if (form) {
  const fields = ["name", "email", "subject", "message"];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function isValid(id) {
    const value = document.getElementById(id).value.trim();
    if (value === "") return false;
    if (id === "email") return emailPattern.test(value);
    return true;
  }

  function showState(id) {
    const field = document.getElementById(id).closest(".field");
    field.classList.toggle("invalid", !isValid(id));
  }

  // ล้างข้อความแจ้งเตือนทันทีเมื่อผู้ใช้แก้ไขช่องนั้น
  fields.forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
      const field = this.closest(".field");
      if (field.classList.contains("invalid") && isValid(id)) {
        field.classList.remove("invalid");
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let allValid = true;
    let firstInvalid = null;

    fields.forEach(function (id) {
      showState(id);
      if (!isValid(id)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = document.getElementById(id);
      }
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    alert("ส่งข้อความเสร็จสิ้น");
    form.reset();
  });
}
