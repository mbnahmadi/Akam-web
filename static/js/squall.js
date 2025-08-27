fetch('./static/squall-text.txt')
    .then(response => {
        if (!response.ok) {
            throw new Error('File not found');
        }
        return response.text();
    })
    .then(data => {
        document.querySelector('.squall-txt').style.display = 'block';
    })
    .catch(error => {
        // اگر خطایی رخ دهد یا فایل پیدا نشود، هیچ کاری انجام ندهید
        console.error('Error:', error);
    });
