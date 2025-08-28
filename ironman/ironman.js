import express from 'express';
import http from 'http';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/ask-thor', (req,res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name : undefined;
    if (!name) {
        return res.status(400).json({ error: 'Missing required field: name' });
    }
    const postData = JSON.stringify({ name });
    const options = {
        hostname: 'thor',
        port: 8000,
        path: '/greet',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const request = http.request(options, (response) => {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', ()=> {
            try {
                const parsed = JSON.parse(data);
                res.json({fromThor: parsed.message});
            } catch(e) {
                res.status(500).json({error: 'Invalid response from Thor'});
            }
        });
    });

    request.on('error', (err) => {
        res.status(502).json({ error: 'Failed to contact Thor' });
    });

    request.write(postData);
    request.end();
});

app.listen(PORT, () => {
    console.log(`Ironman listenning on port ${PORT}`);
});