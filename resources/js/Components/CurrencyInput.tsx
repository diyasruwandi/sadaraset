import { useEffect, useState } from 'react';
import { formatIDR } from '../financial-engine';

interface CurrencyInputProps {
    id?: string;
    label: string;
    value: number;
    onChange: (nextValue: number) => void;
    min?: number;
    step?: number;
    helperText?: string;
}

export default function CurrencyInput({
    id,
    label,
    value,
    onChange,
    min = 0,
    step = 50000,
    helperText,
}: CurrencyInputProps) {
    const [draft, setDraft] = useState<string>(String(value));
    const [isFocused, setIsFocused] = useState<boolean>(false);

    useEffect(() => {
        if (!isFocused) {
            setDraft(String(value));
        }
    }, [value, isFocused]);

    function handleChange(raw: string) {
        setDraft(raw);
        if (raw.trim() === '') {
            onChange(0);
            return;
        }
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) {
            onChange(Math.max(min, parsed));
        }
    }

    function handleBlur() {
        setIsFocused(false);
        setDraft(String(value));
    }

    return (
        <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
                <label htmlFor={id} className="block text-xs font-medium text-gray-700">
                    {label}
                </label>
                <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                    {formatIDR(value)}
                </span>
            </div>
            <input
                id={id}
                type="number"
                min={min}
                step={step}
                value={draft}
                onFocus={() => setIsFocused(true)}
                onBlur={handleBlur}
                onChange={(e) => handleChange(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 tabular-nums focus:border-emerald-600 focus:outline-none"
            />
            {helperText && <p className="text-xs text-gray-500">{helperText}</p>}
        </div>
    );
}
