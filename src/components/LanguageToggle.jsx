import React from 'react'
import { useTranslation } from 'react-i18next'
import { playClick } from '@/lib/sound.js'

export default function LanguageToggle() {
    const { i18n } = useTranslation()

    return (
        <div className="flex gap-2">
            <button
                aria-label="English"
                onClick={() => { playClick(); i18n.changeLanguage('en'); }}
                className={`text-sm px-2 py-1 rounded transition  ${i18n.language === 'en' ? 'bg-white text-black' : 'bg-transparent border text-white hover:bg-zinc-700 '}`}
            >
                EN
            </button>
            <button
                aria-label="Suomi"
                onClick={() => { playClick(); i18n.changeLanguage('fi'); }}
                className={`text-sm px-2 py-1 rounded transition  ${i18n.language === 'fi' ? 'bg-white text-black' : 'bg-transparent border text-white hover:bg-zinc-700 '}`}
            >
                FI
            </button>
        </div>
    )
}