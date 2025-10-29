'use client';
import React from 'react';
import Image from 'next/image';
import FaqSection from '../sections/FaqSection';

const CaseStudiesPage = () => {
    const caseStudies = [
        {
            question: '1. AI-Powered Retail Analytics Platform',
            answer:
                "Our client, a global retail chain, needed a data-driven approach to understand customer behavior. We developed a custom AI-powered analytics platform that processed millions of daily transactions. The system used predictive algorithms to identify high-demand products, optimize inventory, and personalize recommendations. The result was a 30% increase in sales and a 22% reduction in stock-outs within the first quarter.",
        },
        {
            question: '2. Virtual Reality Training for Healthcare',
            answer:
                "A leading medical university partnered with us to design an immersive VR training environment for surgical students. We created a realistic, simulation-based system that allowed students to practice complex surgical procedures in a risk-free virtual environment. This reduced the training time by 40% and improved student proficiency scores by 35%.",
        },
        {
            question: '3. E-Commerce AI Chatbot Integration',
            answer:
                "We implemented a generative AI chatbot for a large e-commerce client, designed to handle customer queries, recommend products, and assist with order tracking. The chatbot was integrated with their CRM and order management systems, providing personalized responses in real-time. The result was a 50% decrease in support ticket volume and a 15% increase in conversion rate.",
        },
        {
            question: '4. Data Science in Financial Risk Management',
            answer:
                "For a fintech company, we built a machine learning model to assess credit risk using alternative data sources like transaction patterns, social signals, and payment behavior. The solution reduced loan default rates by 18% and increased approval accuracy for underbanked applicants by 25%.",
        },
        {
            question: '5. AR Product Visualization for E-Commerce',
            answer:
                "We partnered with a luxury furniture brand to develop an AR application that allows customers to visualize furniture in their own space before purchase. Using WebAR and 3D rendering technologies, the application improved customer engagement and reduced product return rates by 20%.",
        },
        {
            question: '6. Web Development for Enterprise SaaS Platform',
            answer:
                "A SaaS startup needed a robust, scalable platform for their B2B operations. We designed a full-stack web application using React, Node.js, and PostgreSQL, with multi-tenant architecture and real-time analytics. The platform successfully onboarded over 500 businesses within the first six months.",
        },
        {
            question: '7. Digital Marketing Automation Using AI',
            answer:
                "We helped a digital agency automate their ad optimization process using AI. The system analyzed campaign data, adjusted bids, and reallocated budgets dynamically. This automation improved ad ROI by 27% and reduced manual workload by 60%.",
        },
        {
            question: '8. Custom App Development for Logistics',
            answer:
                "For a logistics enterprise, we developed a mobile application for real-time fleet tracking, route optimization, and performance analytics. The app integrated with GPS and IoT devices, reducing fuel costs by 15% and improving delivery efficiency by 25%.",
        },
        {
            question: '9. Generative AI for answer Automation',
            answer:
                "We built an internal answer generation platform leveraging LLM technology to help a media company automate blog and social post creation. The tool generated SEO-optimized answer drafts in seconds, cutting manual effort by 70%.",
        },
        {
            question: '10. Blockchain-based Data Security Solution',
            answer:
                "We designed a blockchain-based solution for securing sensitive client data for a healthcare provider. The decentralized ledger ensured complete data integrity and traceability, meeting HIPAA compliance and improving patient trust.",
        },
        {
            question: '11. Staff Augmentation for Global Tech Firm',
            answer:
                "A global software company required experienced AI engineers on short notice. Through our staff augmentation model, we provided dedicated professionals who integrated seamlessly with their in-house team, accelerating project delivery timelines by 40%.",
        },
        {
            question: '12. Cloud Migration & Optimization Project',
            answer:
                "We migrated an enterprise ERP system from on-premise servers to AWS Cloud, optimizing workloads using containerized microservices. This migration reduced infrastructure costs by 35% and improved system uptime to 99.99%.",
        },
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden -mt-[75px]">
                <Image
                    src="/insights-hero.jpg"
                    alt="Case Studies Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
                    <h1 className="text-white text-6xl sm:text-7xl lg:text-8xl font-bold uppercase mb-4">
                        Case Studies
                    </h1>
                    <p className="text-white text-xl sm:text-2xl italic font-light">
                        Real-world success stories from our global clients
                    </p>
                </div>
            </div>
            <FaqSection faqItems={caseStudies} />
        </div>
    );
};

export default CaseStudiesPage;
