import { useCallback, useEffect, useState } from 'react';

type UseMobileOptions = {
    /** breakpoint in pixels where layout is considered mobile */
    breakpoint?: number;
    /** debounce delay for resize handler */
    debounceTime?: number;
};

export const useMobile = ({ breakpoint = 768, debounceTime = 150 }: UseMobileOptions = {}) => {
    const [width, setWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 1200);
    const [isOpen, setIsOpen] = useState(false);

    const isMobile = width < breakpoint;

    useEffect(() => {
        let timeout: number | undefined;
        const onResize = () => {
            window.clearTimeout(timeout);
            timeout = window.setTimeout(() => setWidth(window.innerWidth), debounceTime);
        };

        window.addEventListener('resize', onResize);
        return () => {
            window.removeEventListener('resize', onResize);
            if (timeout) window.clearTimeout(timeout);
        };
    }, [debounceTime]);

    // close menu automatically when switching to desktop
    useEffect(() => {
        if (!isMobile) setIsOpen(false);
    }, [isMobile]);

    const toggle = useCallback(() => setIsOpen((s) => !s), []);
    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);

    return { isMobile, isOpen, toggle, open, close } as const;
};

export default useMobile;