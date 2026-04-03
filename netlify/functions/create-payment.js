const querystring = require('querystring');
const https = require('https');

exports.handler = async (event) => {
    const paymentData = JSON.parse(event.body);

    const postData = querystring.stringify({
        amount: paymentData.amount,
        currency: 'RUB',
        description: paymentData.description,
        # Include other parameters according to YooKassa's documentation
    });

    const options = {
        hostname: 'api.yookassa.ru',
        path: '/v3/payments',
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': `Basic ${Buffer.from('YOUR_API_KEY:').toString('base64')}`
        }
    };

    return new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    body: data,
                });
            });
        });

        req.on('error', (error) => { reject(error); });
        req.write(postData);
        req.end();
    });
};