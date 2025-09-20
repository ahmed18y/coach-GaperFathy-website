// إخفاء اللودر الأول بعد 3 ثواني
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const firstLoader = document.getElementById('loader-containerr');
        if (firstLoader) {
            firstLoader.classList.add('hiddenn');
            setTimeout(() => {
                firstLoader.style.display = 'none';
            }, 500);
        }
    }, 300); // 3 ثواني
});

// إخفاء اللودر الثاني بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const secondLoader = document.getElementById('loader-containerr');
        if (secondLoader) {
            secondLoader.classList.add('hidden');
            setTimeout(() => {
                secondLoader.style.display = 'none';
            }, 500);
        }
    }, 2000);
});

// نسخ الرقم للكليب بورد
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showCopySuccess();
        }).catch(err => {
            fallbackCopyTextToClipboard(text);
        });
    } else {
        fallbackCopyTextToClipboard(text);
    }
}

// طريقة بديلة للنسخ
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess();
    } catch (err) {
        console.error('فشل في نسخ النص: ', err);
    }
    
    document.body.removeChild(textArea);
}

// إظهار رسالة نجاح النسخ
function showCopySuccess() {
    const successMsg = document.createElement('div');
    successMsg.textContent = 'تم نسخ الرقم!';
    successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(28, 43, 255, 0.9);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideDown 0.3s ease;
    `;
    
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
        successMsg.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(successMsg);
        }, 300);
    }, 2000);
}

// إضافة CSS للرسائل
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// تحسين تجربة المستخدم
document.addEventListener('DOMContentLoaded', function() {
    // إضافة تأثيرات صوتية (اختياري)
    const buttons = document.querySelectorAll('.phone-number, .whatsapp-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // إضافة تأثير بصري
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // تحسين الأداء
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(console.log);
        });
    }
});