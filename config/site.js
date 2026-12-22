/**
 * Site Identity & Rules Configuration — Vishvakarma Matrimony
 */
module.exports = {
    siteKey: process.env.SITE_KEY || 'vishvakarma',
    siteName: process.env.SITE_NAME || 'Vishvakarma Matrimony',
    shortName: 'VishvakarmaMatrimony',
    domain: process.env.FRONTEND_URL || 'https://www.vishvakarmamatrimony.com',
    memberIdPrefix: process.env.MEMBER_ID_PREFIX || 'VK',
    supportEmail: process.env.SMTP_USER || 'support@vishvakarmamatrimony.com',
    supportPhone: process.env.SUPPORT_PHONE || '+91 9487161672',
    communityRestriction: {
        enabled: true,
        requiredReligion: 'Hindu',
        requiredCaste: 'Vishwakarma',
        allowedCastes: ['Vishwakarma', 'Vishvakarma', 'Viswakarma', 'Viswabrahmin', 'Vishwakarma Brahmin'],
        subcastes: [
            'Asari (Viswakarma)',
            'Aachari',
            'Kammalar',
            'Thattan / Porkollar (Goldsmith)',
            'Kollan / Karuman (Blacksmith)',
            'Thachan / Marathachan (Carpenter)',
            'Kalthachan / Silpi (Stone Sculptor)',
            'Kannan / Moosari (Bronze/Brass Smith)',
            'Vishwakarma Brahmin',
            'Viswabrahmin',
            'Panchal',
            'Lohar',
            'Suthar',
            'Sonar',
            'Kansara / Kasera',
            'Badhai',
            'Vadrangi / Vadla',
            'Kamsala',
            'Pattar',
            'Other Vishvakarma Sub-caste'
        ]
    },
    remarriageRules: {
        enabled: false
    }
};
