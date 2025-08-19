import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_id",     // 🔹 replace with your EmailJS Service ID
                "template_id",    // 🔹 replace with your EmailJS Template ID
                form.current,
                "public_key"      // 🔹 replace with your EmailJS Public Key
            )
            .then(
                (result) => {
                    alert("✅ Message Sent Successfully!");
                    form.current.reset();
                },
                (error) => {
                    alert("❌ Failed to send. Try again.");
                    console.log(error.text);
                }
            );
    };

    return (
        <section id="contact" className="py-5">
            <div className="container">
                <h2 className="text-center mb-4">📩 Contact Me</h2>
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form ref={form} onSubmit={sendEmail} className="p-4 shadow rounded bg-light">
                            <div className="mb-3">
                                <label className="form-label">Your Name</label>
                                <input type="text" name="user_name" className="form-control" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Your Email</label>
                                <input type="email" name="user_email" className="form-control" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Message</label>
                                <textarea name="message" rows="4" className="form-control" required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">
                                Send Message 🚀
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
