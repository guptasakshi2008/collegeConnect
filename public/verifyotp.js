
const inputs = document.querySelectorAll('.otp-digit');
const form = document.getElementById('otpForm');
const finalOtp = document.getElementById('finalOtp'); 

inputs.forEach((input, index) => {

    input.addEventListener('input', () => {
        input.value = input.value.replace(/[^0-9]/g, '');

        if (input.value && index < 5) {
            inputs[index + 1].focus();
        }
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && index > 0) {
            inputs[index - 1].focus();
        }
    });

    input.addEventListener('paste', (e) => {
        e.preventDefault();

        const pastedData = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, 6);

        pastedData.split('').forEach((digit, i) => {
            inputs[i].value = digit;
        });

        inputs[Math.min(pastedData.length, 5)].focus();
    });

});

form.addEventListener('submit', (e) => {
    const otp = Array.from(inputs)
        .map(input => input.value)
        .join('');

    if (otp.length !== 6) {
        e.preventDefault();
        alert('Please enter all 6 digits of OTP');
        return;
    }

    finalOtp.value = otp;
});
