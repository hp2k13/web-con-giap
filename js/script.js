const btn = document.getElementById("btnTinh");
const result = document.getElementById("result");
const canchi = document.getElementById("canchi");
const tuvi = document.getElementById("tuvi");
const img = document.getElementById("animalImg");

btn.addEventListener("click", function () {
    const year = parseInt(document.getElementById("year").value);

    if (!year || year < 1900 || year > 2100) {
        result.innerText = "⚠️ Vui lòng nhập năm sinh hợp lệ";
        canchi.innerText = "";
        tuvi.innerText = "";
        img.style.display = "none";
        return;
    }

    // 10 Thiên Can
    const thienCan = [
        "Canh", "Tân", "Nhâm", "Quý",
        "Giáp", "Ất", "Bính", "Đinh",
        "Mậu", "Kỷ"
    ];

    // 12 Địa Chi + hình
    const diaChi = [
        { name: "Thân 🐵", img: "https://i.imgur.com/8Q1ZQZg.png" },
        { name: "Dậu 🐔", img: "https://i.imgur.com/YqZ5FjZ.png" },
        { name: "Tuất 🐶", img: "https://i.imgur.com/2WZtOD6.png" },
        { name: "Hợi 🐷", img: "https://i.imgur.com/7k9dQZp.png" },
        { name: "Tý 🐭", img: "https://i.imgur.com/9zQZQZg.png" },
        { name: "Sửu 🐮", img: "https://i.imgur.com/QZQZQZg.png" },
        { name: "Dần 🐯", img: "https://i.imgur.com/RZQZQZg.png" },
        { name: "Mão 🐰", img: "https://i.imgur.com/TZQZQZg.png" },
        { name: "Thìn 🐲", img: "https://i.imgur.com/VZQZQZg.png" },
        { name: "Tỵ 🐍", img: "https://i.imgur.com/XZQZQZg.png" },
        { name: "Ngọ 🐴", img: "https://i.imgur.com/ZQZQZQZ.png" },
        { name: "Mùi 🐑", img: "https://i.imgur.com/aQZQZQZ.png" }
    ];

    // Tử vi ngắn cho từng con giáp
    const tuViData = [
        "Thông minh, nhanh nhẹn, dễ thích nghi.",
        "Chăm chỉ, cẩn thận, sống nguyên tắc.",
        "Mạnh mẽ, quyết đoán, có tố chất lãnh đạo.",
        "Khéo léo, tinh tế, sống tình cảm.",
        "Nhiệt huyết, tự tin, nhiều tham vọng.",
        "Bí ẩn, sâu sắc, trực giác mạnh.",
        "Năng động, yêu tự do, ghét gò bó.",
        "Hiền lành, nhân hậu, được nhiều người quý.",
        "Thông minh, sáng tạo, có số làm lớn.",
        "Khôn ngoan, linh hoạt, giao tiếp tốt.",
        "Trung thành, sống vì gia đình.",
        "Nhẹ nhàng, nhân ái, thích sự yên bình."
    ];

    const can = thienCan[year % 10];
    const chiIndex = year % 12;
    const chi = diaChi[chiIndex];

    result.innerText = "Con giáp: " + chi.name;
    canchi.innerText = "Can Chi: " + can + " " + chi.name.split(" ")[0];
    tuvi.innerText = "🔮 Tử vi: " + tuViData[chiIndex];

    img.src = chi.img;
    img.style.display = "block";
});
