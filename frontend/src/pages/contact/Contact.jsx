import "./Contact.css";
import axios from "axios";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { API_URL } from "../../config";
import { serverMessage } from "../../api";
import PageHero from "../../components/page-hero/PageHero";
import FormResult from "../../components/form-result/FormResult";
import Editable from "../../components/editable/Editable";
import { useSite, telLink } from "../../site";

const topics = ["A home for rent", "Applying", "I’m a current tenant", "A repair (not an emergency)", "Something else"];

// The Contact page. It sends to the office inbox through our own server
// (the addresses and the confirmation email are set on the admin page's Form Settings tab).
// A link can pick the topic, like /contact?topic=Applying, and start the message with &message=...
const Contact = () => {
    const site = useSite();
    const [params] = useSearchParams();
    const picked = topics.find((topic) => topic.toLowerCase().startsWith(String(params.get("topic") || "").toLowerCase())) || "";
    const [values, setValues] = useState({ name: "", email: "", phone: "", topic: params.get("topic") ? picked : "", message: params.get("message") || "", website: "" });
    const [errors, setErrors] = useState({});
    const [result, setResult] = useState({ type: "", text: "" });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const change = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const submit = async (e) => {
        e.preventDefault();
        const found = {};
        if (values.name.trim().length < 2) {
            found.name = "Please fill in your name.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            found.email = "Please fill in a real email address.";
        }
        if (values.message.trim().length < 5) {
            found.message = "Please write your message.";
        }
        setErrors(found);
        if (Object.keys(found).length > 0) {
            setResult({ type: "error", text: "Please fix the fields marked in red." });
            return;
        }
        setSending(true);
        setResult({ type: "pending", text: "Sending..." });
        try {
            await axios.post(API_URL + "/api/forms/contact", values);
            setSent(true);
        } catch (error) {
            setResult({ type: "error", text: serverMessage(error, "Sorry, it didn’t send. Please try again in a moment.").replace("The server said no: ", "") });
        }
        setSending(false);
    };

    return (
        <main id="contact" className="page">
            <PageHero title={<Editable k="contact.title">Talk to us.</Editable>} intro={<Editable k="contact.intro">Call, or send a message about a home, an application or your lease.</Editable>} />

            <section className="content-section contact-body">
                <div className="inner contact-grid">
                    <div className="contact-card">
                        {sent ? (
                            <div className="contact-sent">
                                <h2>Thank you, {values.name.trim().split(" ")[0]}</h2>
                                <p>We got your message, and we’ll write back to <b>{values.email.trim()}</b>.</p>
                                <button type="button" className="button button-line" onClick={() => {
                                    setSent(false);
                                    setValues({ ...values, topic: "", message: "" });
                                    setResult({ type: "", text: "" });
                                }}>Send another message</button>
                            </div>
                        ) : (
                            <form onSubmit={submit} noValidate>
                                <div className="contact-row">
                                    <label className={errors.name ? "form-field invalid" : "form-field"}>
                                        Name
                                        <input type="text" name="name" value={values.name} onChange={change} autoComplete="name" />
                                        <span className="form-field-error">{errors.name}</span>
                                    </label>
                                    <label className={errors.email ? "form-field invalid" : "form-field"}>
                                        Email
                                        <input type="email" name="email" value={values.email} onChange={change} autoComplete="email" />
                                        <span className="form-field-error">{errors.email}</span>
                                    </label>
                                </div>
                                <div className="contact-row">
                                    <label className="form-field">
                                        <span>Phone <span className="contact-optional">optional</span></span>
                                        <input type="tel" name="phone" value={values.phone} onChange={change} autoComplete="tel" />
                                    </label>
                                    <label className="form-field">
                                        What’s it about?
                                        <select name="topic" value={values.topic} onChange={change}>
                                            <option value="">Choose one</option>
                                            {topics.map((topic) => <option key={topic}>{topic}</option>)}
                                        </select>
                                    </label>
                                </div>
                                <label className={errors.message ? "form-field invalid" : "form-field"}>
                                    Message
                                    <textarea name="message" rows="6" value={values.message} onChange={change}></textarea>
                                    <span className="form-field-error">{errors.message}</span>
                                </label>
                                {/* a hidden box only spam bots fill in */}
                                <input className="contact-trap" type="text" name="website" value={values.website} onChange={change} tabIndex="-1" autoComplete="off" aria-hidden="true" />
                                <button type="submit" className="button button-solid" disabled={sending}>Send message</button>
                                <FormResult type={result.type} text={result.text} />
                            </form>
                        )}
                    </div>

                    <aside className="contact-side">
                        <div>
                            <Editable k="contact.call-title" as="h2">Call</Editable>
                            <a className="contact-phone" href={telLink(site.phone)}>{site.phone}</a>
                            <Editable k="contact.call-text" as="p">For a maintenance emergency, always call.</Editable>
                        </div>
                        <div>
                            <Editable k="contact.email-title" as="h2">Email</Editable>
                            <p><a href={"mailto:" + site.email}>{site.email}</a></p>
                        </div>
                        <div>
                            <Editable k="contact.mail-title" as="h2">Mail</Editable>
                            <p>{site.legalName}<br />{site.address_1}<br />{site.address_2}</p>
                        </div>
                        {site.portal_url && (
                            <div>
                                <Editable k="contact.tenants-title" as="h2">Live in one of our homes?</Editable>
                                <p><a href={site.portal_url} target="_blank" rel="noreferrer">Use your tenant portal</a> for rent and repairs.</p>
                            </div>
                        )}
                    </aside>
                </div>
            </section>
        </main>
    );
};

export default Contact;
