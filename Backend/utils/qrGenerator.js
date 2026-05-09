const QRCode = require('qrcode');
const Evidence = require('../models/Evidence');

const generateQRCode = async (text) => {
    try {
        const qrCodeDataURL = await QRCode.toDataURL(text);
        return qrCodeDataURL;
    } catch (err) {
        throw new Error('QR code generation failed');
    }
};

const generateEvidenceQR = async (evidenceId, caseNumber, description) => {
    const qrText = `EVIDENCE:${evidenceId}|CASE:${caseNumber}|DESC:${description.substring(0, 50)}`;
    return await generateQRCode(qrText);
};

module.exports = {
    generateQRCode,
    generateEvidenceQR
};