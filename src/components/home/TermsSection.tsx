"use client";

import React from 'react';

export default function TermsSection() {
    return (
        <section className="py-10 ">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-gray-200 text-sm">
                    By continuing to use our services, you agree to our comprehensive <a href="/terms" className="text-amber-300 font-semibold hover:underline">Terms and Conditions</a> and <a href="/privacy" className="text-amber-300 font-semibold hover:underline">Privacy Policy</a>.
                </p>
            </div>
        </section>
    );
}