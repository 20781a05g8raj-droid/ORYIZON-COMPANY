'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, CheckCircle, AlertCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getOrderByNumber } from '@/lib/api/orders';

export function TrackOrderClient() {
    const [orderId, setOrderId] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [orderStatus, setOrderStatus] = useState<any>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const queryOrderId = params.get('orderId') || params.get('id');
            const queryPhone = params.get('phone') || params.get('email');
            if (queryOrderId) setOrderId(queryOrderId);
            if (queryPhone) setIdentifier(queryPhone);
        }
    }, []);

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderId.trim() || !identifier.trim()) {
            setError('Please enter both Order ID and your Email or Phone number.');
            return;
        }

        setIsLoading(true);
        setError('');
        setOrderStatus(null);

        try {
            const order = await getOrderByNumber(orderId.trim());

            if (!order) {
                setError('Order not found. Please check your Order ID.');
                return;
            }

            const cleanInput = identifier.trim().toLowerCase();
            const isEmailMatch =
                order.customer_email && order.customer_email.toLowerCase() === cleanInput;
            const cleanDigitsInput = cleanInput.replace(/\D/g, '');
            const cleanOrderPhone = (order.customer_phone || '').replace(/\D/g, '');
            const isPhoneMatch =
                cleanDigitsInput.length >= 10 &&
                cleanOrderPhone.endsWith(cleanDigitsInput.slice(-10));

            if (!isEmailMatch && !isPhoneMatch) {
                setError('Email address or Phone number does not match this order.');
                return;
            }

            const timeline = [
                {
                    status: 'Order Placed',
                    date: new Date(order.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                    }),
                    completed: true,
                },
                {
                    status: 'Processing',
                    date: order.status !== 'pending' ? 'Completed' : '-',
                    completed: ['processing', 'shipped', 'delivered'].includes(order.status),
                },
                {
                    status: 'Shipped',
                    date: ['shipped', 'delivered'].includes(order.status) ? 'Completed' : '-',
                    completed: ['shipped', 'delivered'].includes(order.status),
                },
                {
                    status: 'Out for Delivery',
                    date: order.status === 'delivered' ? 'Completed' : '-',
                    completed: order.status === 'delivered',
                },
                {
                    status: 'Delivered',
                    date:
                        order.status === 'delivered'
                            ? new Date(order.updated_at).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                              })
                            : '-',
                    completed: order.status === 'delivered',
                },
            ];

            const createdDate = new Date(order.created_at);
            createdDate.setDate(createdDate.getDate() + 5);
            const eta = createdDate.toLocaleDateString('en-IN', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });

            setOrderStatus({
                id: order.order_number,
                status: order.status,
                date: new Date(order.created_at).toLocaleDateString('en-IN', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                }),
                eta: order.status === 'delivered' ? 'Delivered' : eta,
                carrier: 'Standard Express Shipping',
                trackingNumber: order.order_number,
                timeline,
            });
        } catch (err) {
            console.error('Tracking error:', err);
            setError('Failed to track order. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusStep = (status: string) => {
        const steps = ['pending', 'processing', 'shipped', 'delivered'];
        return steps.indexOf(status);
    };

    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#FBF9F4]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h1 className="font-heading text-4xl font-bold text-[#2C2C2C] mb-4">
                        Track Your Order
                    </h1>
                    <p className="text-[#666666]">
                        Enter your order details below to check the live status of your Oryizon shipment.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 mb-8">
                    <form onSubmit={handleTrack} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="orderId" className="text-sm font-medium text-[#2C2C2C]">
                                    Order ID
                                </label>
                                <div className="relative">
                                    <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={20} />
                                    <input
                                        type="text"
                                        id="orderId"
                                        value={orderId}
                                        onChange={(e) => setOrderId(e.target.value)}
                                        placeholder="e.g., ORY-..."
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="identifier" className="text-sm font-medium text-[#2C2C2C]">
                                    Email or Phone Number
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={18} />
                                    <input
                                        type="text"
                                        id="identifier"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                        placeholder="Email or 10-digit Phone"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                                <AlertCircle size={16} />
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            size="lg"
                            loading={isLoading}
                            icon={!isLoading ? <Search size={20} /> : undefined}
                        >
                            {isLoading ? 'Tracking...' : 'Track Order'}
                        </Button>
                    </form>
                </div>

                <AnimatePresence>
                    {orderStatus && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-white rounded-2xl shadow-sm p-6 md:p-10"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-6 mb-8 gap-4">
                                <div>
                                    <div className="text-sm text-[#999999] mb-1">Order Status</div>
                                    <div className="text-2xl font-bold text-[#2D5016] flex items-center gap-2 capitalize">
                                        {orderStatus.status}
                                        {orderStatus.status === 'delivered' && <CheckCircle size={24} />}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm text-[#999999] mb-1">Estimated Delivery</div>
                                    <div className="font-medium text-[#2C2C2C]">{orderStatus.eta}</div>
                                </div>
                            </div>

                            <div className="relative pl-8 md:pl-0 space-y-8 md:space-y-0 md:flex md:justify-between md:items-center">
                                <div className="hidden md:block absolute top-[1.35rem] left-0 w-full h-1 bg-gray-100 -z-0">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(getStatusStep(orderStatus.status) / 3) * 100}%` }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="h-full bg-[#2D5016]"
                                    />
                                </div>

                                {orderStatus.timeline.map((step: any, index: number) => {
                                    const isCompleted = step.completed;
                                    return (
                                        <div key={index} className="relative md:flex-1 md:text-center z-10 flex md:block items-start md:items-center gap-4">
                                            {index !== orderStatus.timeline.length - 1 && (
                                                <div className={`md:hidden absolute left-[0.9rem] top-8 bottom-[-2rem] w-1 ${isCompleted ? 'bg-[#2D5016]' : 'bg-gray-100'}`} />
                                            )}

                                            <div
                                                className={`w-8 h-8 rounded-full flex items-center justify-center border-4 transition-colors duration-500 shrink-0 ${
                                                    isCompleted
                                                        ? 'bg-[#2D5016] border-[#2D5016] text-white'
                                                        : 'bg-white border-gray-200 text-gray-300'
                                                }`}
                                            >
                                                {isCompleted ? <CheckCircle size={14} /> : index + 1}
                                            </div>

                                            <div className="pt-1 md:pt-4">
                                                <div className={`font-bold text-sm mb-1 ${isCompleted ? 'text-[#2C2C2C]' : 'text-[#999999]'}`}>
                                                    {step.status}
                                                </div>
                                                <div className="text-xs text-[#999999]">{step.date}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
