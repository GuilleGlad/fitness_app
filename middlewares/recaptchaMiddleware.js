const verifyRecaptcha = async (req, res, next) => {
    const token = req.body?.recaptchaToken ?? req.body?.['g-recaptcha-response'];
    if (typeof token !== 'string' || !token.trim() || token.length > 4096) {
        return res.status(400).json({ message: "Token reCAPTCHA requerido o inválido." });
    }

    const secret = process.env.RECAPTCHA_SECRET_KEY;
    if (!secret) {
        console.error("Falta configurar RECAPTCHA_SECRET_KEY.");
        return res.status(503).json({ message: "La verificación reCAPTCHA no está configurada." });
    }

    let verified = false;
    try {
        const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ secret, response: token.trim() }),
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            console.error(`Error HTTP verificando reCAPTCHA: ${response.status}`);
            return res.status(502).json({ message: "No fue posible verificar reCAPTCHA." });
        }

        const result = await response.json();
        verified = result.success === true;
    } catch (error) {
        console.error("Error verificando reCAPTCHA:", error.message);
        return res.status(502).json({ message: "No fue posible verificar reCAPTCHA." });
    }

    if (!verified) {
        return res.status(403).json({ message: "La verificación reCAPTCHA falló." });
    }

    return next();
};

module.exports = verifyRecaptcha;
