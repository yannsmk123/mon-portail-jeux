export declare const CardImageLanguage: {
    readonly ENGLISH: {
        readonly name: "ENGLISH";
        readonly value: "en";
        readonly label: "English";
        readonly locales: readonly ["en"];
    };
    readonly JAPANESE: {
        readonly name: "JAPANESE";
        readonly value: "ja";
        readonly label: "日本語";
        readonly locales: readonly ["ja"];
    };
    readonly KOREAN: {
        readonly name: "KOREAN";
        readonly value: "ko";
        readonly label: "한국어";
        readonly locales: readonly ["ko"];
    };
    readonly CHINESE: {
        readonly name: "CHINESE";
        readonly value: "zh";
        readonly label: "中文";
        readonly locales: readonly ["zh-CN", "zh-TW"];
    };
};
export type CardImageLanguage = (typeof CardImageLanguage)[keyof typeof CardImageLanguage]["value"];
//# sourceMappingURL=CardImageLanguage.d.ts.map