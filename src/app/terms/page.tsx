'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const TermsAndConditionPage = () => {
    const router = useRouter();
    const [isChecked, setIsChecked] = useState(false);

    const handleDone = () => {
        if (isChecked) {
            router.push('/');
        }
    };

    const termsSections = [
        {
            title: '1. Acceptance of Terms',
            content: "By accessing and using this service, you accept and agree to be bound by the terms and provisions of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services, which may be posted and modified from time to time. All such guidelines or rules are hereby incorporated by reference into the Terms and Conditions."
        },
        {
            title: '2. Description of Service',
            content: "The company provides users with access to a rich collection of resources, including various services, tools, and personalized content (the 'Service'). You understand and agree that the Service may include certain communications from the company, such as service announcements and administrative messages, and that these communications are considered part of the Service."
        },
        {
            title: '3. User Conduct and Responsibilities',
            content: "You are responsible for all activities that occur under your account. You agree to use the Service only for lawful purposes. You must not: A) Upload, post, or transmit any content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, invasive of another's privacy, hateful, or racially, ethnically, or otherwise objectionable. B) Impersonate any person or entity, or falsely state or otherwise misrepresent your affiliation with a person or entity. C) Interfere with or disrupt the Service or servers or networks connected to the Service. D) Collect or store personal data about other users without their express consent."
        },
        {
            title: '4. Intellectual Property Rights',
            content: "The Service and all materials incorporated into the Service ('Material'), including, without limitation, text, graphics, logos, icons, and images, are the property of the company or its licensors and are protected by international copyright, trademark, and other intellectual property laws. You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of the Service, use of the Service, or access to the Service without the express written permission of the company."
        },
        {
            title: '5. Disclaimers and Limitation of Liability',
            content: "THE SERVICE IS PROVIDED ON AN 'AS IS' AND 'AS AVAILABLE' BASIS. THE COMPANY EXPRESSLY DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. THE COMPANY WILL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES, INCLUDING BUT NOT LIMITED TO, DAMAGES FOR LOSS OF PROFITS, GOODWILL, USE, DATA, OR OTHER INTANGIBLE LOSSES."
        },
        {
            title: '6. Privacy and Data Protection',
            content: "We are committed to protecting your privacy and personal data. Any information collected through the Service will be handled in accordance with our Privacy Policy. By using the Service, you consent to the collection, use, and disclosure of your information as described in our Privacy Policy. We implement reasonable security measures to protect your data from unauthorized access, alteration, or destruction."
        },
        {
            title: '7. Termination of Service',
            content: "The company reserves the right to terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms and Conditions. Upon termination, your right to use the Service will immediately cease. All provisions of the Terms and Conditions which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, and limitations of liability."
        },
        {
            title: '8. Modifications to Service and Terms',
            content: "The company reserves the right to modify or discontinue, temporarily or permanently, the Service (or any part thereof) with or without notice. We also reserve the right to update, change, or replace any part of these Terms and Conditions by posting updates and changes to our website. It is your responsibility to check our website periodically for changes. Your continued use of or access to the Service following the posting of any changes constitutes acceptance of those changes."
        },
        {
            title: '9. Governing Law and Dispute Resolution',
            content: "These Terms and Conditions shall be governed by and construed in accordance with the laws of the jurisdiction in which the company operates, without regard to its conflict of law provisions. Any disputes arising out of or relating to these Terms and Conditions or the Service shall be resolved through binding arbitration in accordance with the rules of the applicable arbitration association. You agree to submit to the personal jurisdiction of the courts located within that jurisdiction for the purpose of litigating all such claims or disputes."
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section with reduced height */}
            <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden -mt-[75px]">
                {/* Background Image */}
                <Image
                    src="/insights-hero.jpg"
                    alt="Background Image"
                    fill
                    className="object-cover"
                    priority
                />

                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
                    {/* Main Heading */}
                    <h1 className="text-white text-6xl sm:text-7xl lg:text-8xl font-bold uppercase mb-4">
                        Terms & Condition
                    </h1>

                    {/* Subtext */}
                    <p className="text-white text-xl sm:text-2xl italic font-light">
                        Governing your use of our services
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="bg-white p-6 lg:p-8">
                    <h2 className="text-4xl font-bold text-[#1E1E1E] mb-8 text-center">
                        Our Service Agreement
                    </h2>

                    {/* Map through the terms sections */}
                    {termsSections.map((section, index) => (
                        <div key={index} className="mb-10">
                            <h3 className="text-2xl font-semibold text-[#E45D25] mb-3">
                                {section.title}
                            </h3>
                            <p className="text-gray-700 leading-relaxed pl-5 border-l-4 border-gray-200">
                                {section.content}
                            </p>
                        </div>
                    ))}

                    {/* Checkbox and Done Button */}
                    <div className="mt-8 flex flex-col gap-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)}
                                className="w-4 h-4 cursor-pointer accent-[#E45D25]"
                            />
                            <p className="text-gray-600 text-sm italic">
                                These Terms and Conditions are effective as of **October 29, 2025**. We reserve the right to change this policy at any time, so please check back frequently to see any updates.
                            </p>
                        </label>

                        <button
                            onClick={handleDone}
                            disabled={!isChecked}
                            className={`px-4 py-2 rounded-md font-semibold text-lg transition-all duration-300 max-w-[100px] ${isChecked
                                    ? 'bg-[#E45D25] text-white cursor-pointer hover:bg-[#c94e1f]'
                                    : 'border border-[#E45D25] text-[#E45D25] cursor-not-allowed'
                                }`}
                        >
                            Done
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditionPage;