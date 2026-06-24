const express = require("express");
const cors = require("cors");
const { translate } = require("@vitalets/google-translate-api");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/translate", async (req, res) => {
    try {
        const { text, target } = req.body;

        const result = await translate(text, {
            to: target
        });

        res.json({
            translatedText: result.text
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Translation failed"
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});