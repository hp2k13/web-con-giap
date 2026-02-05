const btn = document.getElementById("btnTinh");
const result = document.getElementById("result");
const img = document.getElementById("animalImg");

btn.addEventListener("click", function () {
    const year = document.getElementById("year").value;

    if (year === "") {
        result.innerText = "⚠️ Vui lòng nhập năm sinh";
        img.style.display = "none";
        return;
    }

    const conGiap = [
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

    const index = year % 12;
    const animal = conGiap[index];

    result.innerText = "Bạn tuổi: " + animal.name;
    img.src = animal.img;
    img.style.display = "block";
});
