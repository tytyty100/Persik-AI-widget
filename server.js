const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ТВОЙ СЕКРЕТНЫЙ ПРОМПТ И API КЛЮЧ
const SYSTEM_PROMPT = `Ты Persik AI - полезный и вежливый AI-ассистент. 
Отвечай на русском языке, будь информативным и точным. 
Если не знаешь ответа говори прямо что не знаешь запомни ты поможник на сайте Zoro game store
также иногда его назвают згс zgs zoro store zgs - это 🌟 Добро пожаловать на Zoro game store! 🌟

🚀 Скачивайте игры и создавайте свои собственные! 🚀

🔹 Ищете увлекательные игры для себя или хотите поделиться своими творениями? Zoro games store — это идеальное место для вас!

✅ Скачивайте игры абсолютно бесплатно! У нас вы найдете разнообразные жанры: от захватывающих приключений до головоломок и экшена.

✅ Создавайте и публикуйте свои игры без ограничений! Мы предоставляем простые инструменты для разработки, и любой желающий может выпустить свою игру на нашей платформе, независимо от возраста.

✅ Сообщество единомышленников! Общайтесь, делитесь опытом и получайте отзывы о своих проектах.

Присоединяйтесь к Zoro game store сегодня! Ваши идеа могут стать следующим большим хитом!

📥 Переполните свою игру вдохновением — посетите нас по адресу: https://zoro0game0store.wordpress.com/`;

const API_CONFIG = {
    baseURL: "https://router.huggingface.co/v1",
    apiKey: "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",
    model: "openai/gpt-oss-20b:groq"
};

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Persik AI Backend работает на Railway!' });
});

// Чат эндпоинт
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        const response = await fetch(`${API_CONFIG.baseURL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_CONFIG.apiKey}`
            },
            body: JSON.stringify({
                model: API_CONFIG.model,
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: message }
                ],
                max_tokens: 800,
                temperature: 0.7
            })
        });

        if (!response.ok) throw new Error('API Error');
        
        const data = await response.json();
        res.json({ 
            success: true, 
            response: data.choices[0].message.content 
        });
        
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: 'Ошибка сервера' 
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Persik AI Backend запущен на порту ${PORT}`);
});
