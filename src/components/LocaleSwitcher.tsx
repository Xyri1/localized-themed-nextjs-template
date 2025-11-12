'use client'

import { useLocale} from 'next-intl'
import { setLocale } from '@/src/app/actions'
import { useTransition } from 'react'
import { Button } from '@/components/ui/button'

export default function LocaleSwitcher() {
    const locale = useLocale();
    const [isPending, startTransition] = useTransition();

    const handleLocaleChange = (newLocale: string) => {
        startTransition(() => {
            setLocale(newLocale);
        });
    };

    return (
        <Button variant="outline" size="lg" onClick={() => handleLocaleChange(locale === 'en' ? 'zh' : 'en')} disabled={isPending}>
            {locale === 'en' ? '中文' : 'English'}
        </Button>
    );
}