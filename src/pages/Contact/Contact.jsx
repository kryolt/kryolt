import { MotionConfig } from "framer-motion";

import ContactHero from "./components/ContactHero/ContactHero";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactInfo from "./components/ContactInfo/ContactInfo";

import "./Contact.css";

export default function Contact() {
    return (
        <MotionConfig reducedMotion="user">
            <main className="contact-page">
                <ContactHero />
                <ContactForm />
                <ContactInfo />
            </main>
        </MotionConfig>
    );
}