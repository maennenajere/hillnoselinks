import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageToggle from './LanguageToggle.jsx'

export default function NotFound() {
    const { t } = useTranslation()

    useEffect(() => {
        const previousTitle = document.title
        document.title = t('seo.notFound.title')

        const robots = document.querySelector('meta[name="robots"]')
        const description = document.querySelector('meta[name="description"]')
        const previousRobots = robots?.getAttribute('content')
        const previousDescription = description?.getAttribute('content')
        robots?.setAttribute('content', 'noindex, nofollow')
        description?.setAttribute('content', t('seo.notFound.description'))

        return () => {
            document.title = previousTitle
            if (previousRobots) robots.setAttribute('content', previousRobots)
            if (previousDescription) description.setAttribute('content', previousDescription)
        }
    }, [t])

    return (
        <div className="relative min-h-dvh bg-app-background">
            <div className="absolute top-3 right-3 z-20">
                <LanguageToggle />
            </div>
            <main className="grid min-h-dvh place-items-center px-4 text-white">
                <section className="flex flex-col items-center justify-center text-center gap-4">
                    <h1 className="font-bold text-7xl">404</h1>
                    <p className="text-xl text-white/70">{t('notFound.message')}</p>
                    <a
                        href="/"
                        className="mt-2 px-5 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-100 transition-colors"
                    >
                        {t('notFound.back')}
                    </a>
                </section>
            </main>
        </div>
    )
}
