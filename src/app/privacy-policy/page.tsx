'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const PrivacyPolicyPage = () => {
    const router = useRouter();
    const [isChecked, setIsChecked] = useState(false);

    const handleDone = () => {
        if (isChecked) {
            router.push('/');
        }
    };

    const privacySections = [
        {
            title: '1. Introduction',
            content: "Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services. Please read this policy carefully to understand our views and practices regarding your personal data and how we treat it."
        },
        {
            title: '2. Information We Collect',
            content: "We may collect information about you in a variety of ways. The information we may collect via the Service includes: A) Personal Data such as your name, email address, phone number, or other identifying information voluntarily provided. B) Usage Data such as IP address, browser type, access times, and the pages you visit within our Service. C) Cookies and Tracking Technologies to personalize your experience and analyze usage patterns."
        },
        {
            title: '3. How We Use Your Information',
            content: "We use the information we collect to: A) Provide, operate, and maintain our Service. B) Improve, personalize, and expand our Service. C) Understand and analyze how you use our Service. D) Develop new products, services, and features. E) Communicate with you directly or through our partners, including for customer service and marketing purposes."
        },
        {
            title: '4. Sharing of Information',
            content: "We may share your information with third parties only in the following cases: A) With service providers who assist in our business operations. B) To comply with legal obligations or respond to lawful requests. C) To protect and defend our rights or property. D) In connection with a business transfer such as a merger or acquisition."
        },
        {
            title: '5. Data Security',
            content: "We use appropriate technical and organizational measures to protect your personal information from unauthorized access, use, alteration, or destruction. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee absolute security due to the inherent risks of internet transmission."
        },
        {
            title: '6. Your Data Protection Rights',
            content: "Depending on your location, you may have the following rights regarding your personal data: A) The right to access – You can request copies of your personal data. B) The right to rectification – You can request correction of inaccurate data. C) The right to erasure – You can request deletion of your data under certain conditions. D) The right to restrict or object to processing – You can limit or stop how we use your data."
        },
        {
            title: '7. Retention of Data',
            content: "We will retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy unless a longer retention period is required or permitted by law. Once the data is no longer needed, we will securely delete or anonymize it."
        },
        {
            title: '8. Cookies Policy',
            content: "We use cookies and similar technologies to improve user experience, analyze traffic, and personalize content. You can choose to disable cookies through your browser settings, but this may affect the functionality of our Service."
        },
        {
            title: '9. Changes to This Policy',
            content: "We reserve the right to update or change this Privacy Policy at any time. Any changes will be posted on this page with an updated revision date. Continued use of the Service after any such modifications constitutes your acknowledgment of the modified policy and agreement to abide by it."
        },
        {
            title: '10. Contact Us',
            content: "If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at: privacy@aitoxr.com. We will make every effort to resolve your concerns in a timely and satisfactory manner."
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden -mt-[75px]">
                <Image
                    src="/insights-hero.jpg"
                    alt="Background Image"
                    fill
                    className="object-cover"
                    priority
                />

                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
                    <h1 className="text-white text-6xl sm:text-7xl lg:text-8xl font-bold uppercase mb-4">
                        Privacy Policy
                    </h1>
                    <p className="text-white text-xl sm:text-2xl italic font-light">
                        How we collect, use, and protect your data
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="bg-white p-6 lg:p-8">
                    <h2 className="text-4xl font-bold text-[#1E1E1E] mb-8 text-center">
                        Our Privacy Commitment
                    </h2>

                    {/* Policy Sections */}
                    {privacySections.map((section, index) => (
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
                                This Privacy Policy is effective as of <strong>October 29, 2025</strong>. We may update it periodically, so please review it frequently for any changes or updates.
                            </p>
                        </label>

                        <button
                            onClick={handleDone}
                            disabled={!isChecked}
                            className={`px-4 py-2 rounded-md font-semibold text-lg transition-all duration-300 max-w-[100px] ${
                                isChecked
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

export default PrivacyPolicyPage;
