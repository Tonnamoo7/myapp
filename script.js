const imageInput = document.getElementById('imageInput');
const classifyBtn = document.getElementById('classifyBtn');

const categories = {
    banana: document.getElementById('banana'),
    orange: document.getElementById('orange'),
    apple: document.getElementById('apple'),
    mixed: document.getElementById('mixed')
};

// ฟังก์ชันตรวจสอบประเภทจากชื่อไฟล์
function classifyImage(fileName) {
    const lowerName = fileName.toLowerCase();
    if (lowerName.includes('banana') || lowerName.includes('กล้วย')) {
        return 'banana';
    } else if (lowerName.includes('orange') || lowerName.includes('ส้ม')) {
        return 'orange';
    } else if (lowerName.includes('apple') || lowerName.includes('แอปเปิ้ล')) {
        return 'apple';
    } else {
        return 'mixed';
    }
}

classifyBtn.addEventListener('click', () => {
    // เคลียร์รูปเก่า
    for (let key in categories) {
        categories[key].innerHTML = '';
    }

    const files = imageInput.files;
    if (files.length === 0) {
        alert('กรุณาเลือกไฟล์รูปก่อน');
        return;
    }

    for (let file of files) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;

            const category = classifyImage(file.name);
            categories[category].appendChild(img);
        }
        reader.readAsDataURL(file);
    }
});
