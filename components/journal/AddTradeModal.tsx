"use client";

import { useState, useCallback } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { TradeData } from "@/lib/types";

interface AddTradeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (trade: Omit<TradeData, 'id'>) => void;
}

type TradeSide = 'LONG' | 'SHORT';

/**
 * Modal component for adding new trades to the journal
 */
export function AddTradeModal({ isOpen, onClose, onSave }: AddTradeModalProps) {
    const [formData, setFormData] = useState({
        pair: '',
        side: 'LONG' as TradeSide,
        size: '',
        entry: '',
        exit: '',
        fee: '',
        date: new Date().toISOString().split('T')[0],
        entryTime: '',
        exitTime: '',
        notes: '',
        tags: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSaving, setIsSaving] = useState(false);

    const validateForm = useCallback((): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.pair.trim()) {
            newErrors.pair = 'Trading pair is required';
        }
        if (!formData.size.trim()) {
            newErrors.size = 'Size is required';
        }
        if (!formData.entry || isNaN(Number(formData.entry))) {
            newErrors.entry = 'Valid entry price is required';
        }
        if (!formData.exit || isNaN(Number(formData.exit))) {
            newErrors.exit = 'Valid exit price is required';
        }
        if (!formData.date) {
            newErrors.date = 'Date is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [formData]);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSaving(true);

        try {
            const entry = Number(formData.entry);
            const exit = Number(formData.exit);
            const fee = Number(formData.fee) || 0;

            // Calculate PnL based on side
            let pnl: number;
            if (formData.side === 'LONG') {
                pnl = (exit - entry) * parseFloat(formData.size) - fee;
            } else {
                pnl = (entry - exit) * parseFloat(formData.size) - fee;
            }

            // Calculate duration in minutes
            let duration = 0;
            if (formData.entryTime && formData.exitTime) {
                const entryDate = new Date(`${formData.date}T${formData.entryTime}`);
                const exitDate = new Date(`${formData.date}T${formData.exitTime}`);
                duration = Math.round((exitDate.getTime() - entryDate.getTime()) / 60000);
            }

            const newTrade: Omit<TradeData, 'id'> = {
                pair: formData.pair.toUpperCase(),
                side: formData.side,
                size: formData.size,
                entry,
                exit,
                fee,
                pnl,
                date: formData.date,
                entryTime: formData.entryTime ? `${formData.date}T${formData.entryTime}:00` : '',
                exitTime: formData.exitTime ? `${formData.date}T${formData.exitTime}:00` : '',
                duration: Math.max(0, duration),
                notes: formData.notes,
                tags: formData.tags.split(',').map(t => t.trim()).filter(t => t.startsWith('#') || t.length === 0),
                volume: entry * parseFloat(formData.size) || 0,
            };

            onSave(newTrade);
            onClose();

            // Reset form
            setFormData({
                pair: '',
                side: 'LONG',
                size: '',
                entry: '',
                exit: '',
                fee: '',
                date: new Date().toISOString().split('T')[0],
                entryTime: '',
                exitTime: '',
                notes: '',
                tags: '',
            });
        } finally {
            setIsSaving(false);
        }
    }, [formData, validateForm, onSave, onClose]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-surface-dark border-2 border-black shadow-neobrutal w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b-2 border-black bg-primary">
                    <h2 className="font-bold text-black text-lg uppercase tracking-wider">Add New Trade</h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-black/10 transition-colors"
                    >
                        <X className="w-5 h-5 text-black" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    {/* Trading Pair & Side */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Trading Pair *
                            </label>
                            <input
                                type="text"
                                name="pair"
                                value={formData.pair}
                                onChange={handleChange}
                                placeholder="BTC-PERP"
                                className={`w-full bg-black/20 border-2 ${errors.pair ? 'border-red-500' : 'border-white/10'} p-2 text-sm font-mono focus:outline-none focus:border-primary`}
                            />
                            {errors.pair && (
                                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {errors.pair}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Side *
                            </label>
                            <select
                                name="side"
                                value={formData.side}
                                onChange={handleChange}
                                className="w-full bg-black/20 border-2 border-white/10 p-2 text-sm font-mono focus:outline-none focus:border-primary"
                            >
                                <option value="LONG">LONG</option>
                                <option value="SHORT">SHORT</option>
                            </select>
                        </div>
                    </div>

                    {/* Size & Fee */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Size *
                            </label>
                            <input
                                type="text"
                                name="size"
                                value={formData.size}
                                onChange={handleChange}
                                placeholder="1.5 BTC"
                                className={`w-full bg-black/20 border-2 ${errors.size ? 'border-red-500' : 'border-white/10'} p-2 text-sm font-mono focus:outline-none focus:border-primary`}
                            />
                            {errors.size && (
                                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {errors.size}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Fee (USD)
                            </label>
                            <input
                                type="number"
                                name="fee"
                                value={formData.fee}
                                onChange={handleChange}
                                placeholder="0.00"
                                step="0.01"
                                className="w-full bg-black/20 border-2 border-white/10 p-2 text-sm font-mono focus:outline-none focus:border-primary"
                            />
                        </div>
                    </div>

                    {/* Entry & Exit Price */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Entry Price *
                            </label>
                            <input
                                type="number"
                                name="entry"
                                value={formData.entry}
                                onChange={handleChange}
                                placeholder="50000.00"
                                step="0.01"
                                className={`w-full bg-black/20 border-2 ${errors.entry ? 'border-red-500' : 'border-white/10'} p-2 text-sm font-mono focus:outline-none focus:border-primary`}
                            />
                            {errors.entry && (
                                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {errors.entry}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Exit Price *
                            </label>
                            <input
                                type="number"
                                name="exit"
                                value={formData.exit}
                                onChange={handleChange}
                                placeholder="52000.00"
                                step="0.01"
                                className={`w-full bg-black/20 border-2 ${errors.exit ? 'border-red-500' : 'border-white/10'} p-2 text-sm font-mono focus:outline-none focus:border-primary`}
                            />
                            {errors.exit && (
                                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {errors.exit}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Date & Times */}
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Date *
                            </label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className={`w-full bg-black/20 border-2 ${errors.date ? 'border-red-500' : 'border-white/10'} p-2 text-sm font-mono focus:outline-none focus:border-primary`}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Entry Time
                            </label>
                            <input
                                type="time"
                                name="entryTime"
                                value={formData.entryTime}
                                onChange={handleChange}
                                className="w-full bg-black/20 border-2 border-white/10 p-2 text-sm font-mono focus:outline-none focus:border-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                                Exit Time
                            </label>
                            <input
                                type="time"
                                name="exitTime"
                                value={formData.exitTime}
                                onChange={handleChange}
                                className="w-full bg-black/20 border-2 border-white/10 p-2 text-sm font-mono focus:outline-none focus:border-primary"
                            />
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                            Notes
                        </label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Trade notes..."
                            rows={2}
                            className="w-full bg-black/20 border-2 border-white/10 p-2 text-sm focus:outline-none focus:border-primary resize-none"
                        />
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                            Tags (comma separated)
                        </label>
                        <input
                            type="text"
                            name="tags"
                            value={formData.tags}
                            onChange={handleChange}
                            placeholder="#Breakout, #TrendFollowing"
                            className="w-full bg-black/20 border-2 border-white/10 p-2 text-sm focus:outline-none focus:border-primary"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-white/10">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2 px-4 border-2 border-white/20 text-sm font-bold uppercase hover:bg-white/5 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="flex-1 py-2 px-4 bg-primary text-black border-2 border-black font-bold uppercase shadow-neobrutal-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
                            {isSaving ? 'Saving...' : 'Save Trade'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
