
const sendEmail = async (to, subject, text) => {
    if (!process.env.BREVO_API_KEY) {
        throw new Error('BREVO_API_KEY is not configured');
    }

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
            accept: 'application/json',
            'api-key': process.env.BREVO_API_KEY,
            'content-type': 'application/json'
        },
        body: JSON.stringify({
            sender: {
                name: 'Anurag Developments',
                email: 'anuragnautiyal33@gmail.com'
            },
            to: [{ email: to }],
            subject,
            textContent: text
        })
    });

    const responseText = await response.text();

    if (!response.ok) {
        console.error('Brevo API error:', response.status, responseText);
        throw new Error(`Brevo email failed: ${response.status}`);
    }

    const result = JSON.parse(responseText);
    console.log('Email sent:', result.messageId);
};

export default sendEmail;
