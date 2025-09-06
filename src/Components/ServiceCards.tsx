import React, { useRef } from 'react';
import { motion } from 'framer-motion';

import medicalHistoryIcon from '../../public/assets/Health Graph.png';
import medicalCertificateIcon from '../../public/assets/Diploma.png';
import billingSystemIcon from '../../public/assets/Estimate.png';
import digitalPrescriptionIcon from '../../public/assets/icons8-prescription-100 1.png';
import eAppointmentIcon from '../../public/assets/icons8-calendar-50 (1) 1.png';
import mobileAppIcon from '../../public/assets/icons8-mobile-app-60 1.png';

import useOnScreen from '../Hooks/useOnScreen.ts';

interface Feature {
    title: string;
    description: React.ReactNode;
}

const features: Feature[] = [
    {
        title: 'Medical History',
        description:
            "eMedKit provides instant access to patients' medical histories, including diagnoses and treatments, enabling data-driven decisions for personalized, efficient care and improved outcomes.",
    },
    {
        title: 'Medical Certificate',
        description:
            'eMedKit doctors can quickly generate professional medical certificates with customizable templates. This feature ensures accuracy, saves time, and provides patients with clear, well-structured documents.',
    },
    {
        title: 'Billing System',
        description:
            'eMedKit doctors can quickly generate professional medical certificates with customizable templates. This feature ensures accuracy, saves time, and provides patients with clear, well-structured documents.',
    },
    {
        title: 'Digital Prescription',
        description: (
            <>
                eMedKit simplifies prescription writing with a user-friendly interface, allowing doctors to create clear, structured digital prescriptions quickly, easily print, email, or share via WhatsApp for seamless
                <br />
                patient care.
            </>
        ),
    },
    {
        title: 'E-Appointment',
        description:
            'eMedKit streamlines appointment scheduling with an intuitive system. Book, reschedule, or cancel online, while automated SMS alerts minimize no-shows and improve clinic efficiency for better patient flow.',
    },
    {
        title: 'Mobile Application',
        description:
            'eMedKit’s mobile app keeps patients informed with appointment reminders, online prescriptions, and health insights, improving adherence, reducing wait times, and ensuring better healthcare management.',
    },
];

const FeatureCards: React.FC = () => {
    const medicalHistoryCircleStyle = {
        background: `linear-gradient(to top, #579B93, transparent), #4AA7AC`,
    };

    const medicalCertificateCardStyle = {
        background: `linear-gradient(to top, #579B93, transparent), #4AA7AC`,
    };

    return (
        <section className=" px-4 py-12 sm:px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 max-w-[1600px] mb-8 mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 sm:gap-10 md:gap-14 lg:gap-20 xl:gap-24 justify-items-center">
                {features.map((feature, idx) => {
                    const ref = useRef<HTMLDivElement>(null);
                    const isVisible = useOnScreen(ref, '100px');

                    const isMedicalHistory = feature.title === 'Medical History';
                    const isMedicalCertificate = feature.title === 'Medical Certificate';
                    const isBillingSystem = feature.title === 'Billing System';
                    const isDigitalPrescription = feature.title === 'Digital Prescription';
                    const isMobileApplication = feature.title === 'Mobile Application';
                    const isEAppointment = feature.title === 'E-Appointment';

                    const useCertificateStyle = isMedicalCertificate || isDigitalPrescription || isMobileApplication;

                    return (
                        <motion.div
                            key={idx}
                            ref={ref}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isVisible ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className={`relative  w-full max-w-sm md:max-w-[370px] min-h-[270px] sm:min-h-[290px] lg:min-h-[310px] rounded-2xl pt-[75px] px-4 sm:px-6 text-center border ${
                                useCertificateStyle ? '' : 'bg-white'
                            }`}
                            style={useCertificateStyle ? medicalCertificateCardStyle : {}}
                        >
                            {/* Circle Icon */}
                            <div
                                style={
                                    isMedicalHistory || isBillingSystem || isEAppointment
                                        ? medicalHistoryCircleStyle
                                        : {}
                                }
                                className={`absolute -top-[55px]  left-1/2 transform -translate-x-1/2 w-[90px] sm:w-[100px] md:w-[116px] h-[90px] sm:h-[100px] md:h-[110px] rounded-full flex items-center justify-center text-3xl font-bold ${
                                    useCertificateStyle
                                        ? 'bg-white border border-cyclegray text-black'
                                        : isMedicalHistory || isBillingSystem || isEAppointment
                                            ? 'text-white'
                                            : 'text-white bg-teal-600'
                                }`}
                            >
                                <img
                                    src={
                                        isMedicalHistory
                                            ? medicalHistoryIcon
                                            : isMedicalCertificate
                                                ? medicalCertificateIcon
                                                : isBillingSystem
                                                    ? billingSystemIcon
                                                    : isDigitalPrescription
                                                        ? digitalPrescriptionIcon
                                                        : isEAppointment
                                                            ? eAppointmentIcon
                                                            : mobileAppIcon
                                    }
                                    alt={`${feature.title} Icon`}
                                    className="w-[40px] sm:w-[50px] md:w-[56px] h-auto"
                                />
                            </div>

                            {/* Title */}
                            <h3
                                className={`text-[20px] sm:text-[22px] md:text-[25px] font-medium font-poppins mb-2 ${
                                    useCertificateStyle ? 'text-white' : ''
                                }`}
                            >
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p
                                className={`text-[11px] sm:text-[12px] md:text-[13px]  font-normal mt-4 font-poppins overflow-y-auto max-h-[140px] sm:max-h-[150px] md:max-h-[160px] px-1 ${
                                    useCertificateStyle ? 'text-white' : 'text-gray-600'
                                }`}
                            >
                                {feature.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

export default FeatureCards;
